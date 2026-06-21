import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { products } from "@/data/products";
import { whatsappLink, site } from "@/data/site";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  company: z.string().min(2, "Company is required"),
  country: z.string().min(2, "Country is required"),
  product: z.string().min(1, "Select a product"),
  quantity: z.string().min(1, "Quantity is required"),
  monthly: z.string().optional(),
  whatsapp: z.string().min(7, "Enter a valid WhatsApp number"),
  incoterm: z.string().optional(),
  port: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const incoterms = ["FOB", "CIF", "CFR", "EXW", "DDP"];

export function EnquiryForm({
  variant = "standard",
  defaultProduct,
  className,
}: {
  variant?: "standard" | "export";
  defaultProduct?: string;
  className?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { product: defaultProduct ?? "", incoterm: "" },
  });

  const onSubmit = async (values: FormValues) => {
    // Frontend-only: simulate submission. Backend/lead storage added later.
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(true);
    toast.success("Enquiry received — our team will respond shortly.");
    // eslint-disable-next-line no-console
    console.info("Enquiry (frontend-only):", values);
    reset({ product: defaultProduct ?? "", incoterm: "" });
  };

  const buildWhatsapp = () => {
    const v = getValues();
    const msg = `New enquiry from ${v.name || "(name)"} at ${v.company || "(company)"} — ${
      v.product || "product"
    }, qty ${v.quantity || "?"}${v.country ? `, ${v.country}` : ""}.`;
    return whatsappLink(msg);
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-2xl border border-leaf/30 bg-card p-8 text-center shadow-[var(--shadow-card)]",
          className,
        )}
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-leaf text-primary-foreground">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-4 font-display text-xl font-semibold text-forest">Thank you!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your enquiry has been received. Continue the conversation instantly on WhatsApp, or our team
          will reach out via email.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            <Button variant="whatsapp" className="w-full sm:w-auto">
              <MessageCircle /> Continue on WhatsApp
            </Button>
          </a>
          <Button variant="outline" onClick={() => setSubmitted(false)}>
            Submit another enquiry
          </Button>
        </div>
      </div>
    );
  }

  const fieldError = (k: keyof FormValues) =>
    errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]?.message}</p> : null;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn(
        "rounded-2xl border border-forest/10 bg-card p-6 shadow-[var(--shadow-card)] sm:p-8",
        className,
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Your full name" {...register("name")} />
          {fieldError("name")}
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" placeholder="Company name" {...register("company")} />
          {fieldError("company")}
        </div>
        <div>
          <Label htmlFor="country">Country</Label>
          <Input id="country" placeholder="Your country" {...register("country")} />
          {fieldError("country")}
        </div>
        <div>
          <Label htmlFor="product">Product</Label>
          <Select
            value={watch("product")}
            onValueChange={(val) => setValue("product", val, { shouldValidate: true })}
          >
            <SelectTrigger id="product">
              <SelectValue placeholder="Select a product" />
            </SelectTrigger>
            <SelectContent>
              {products.map((p) => (
                <SelectItem key={p.slug} value={p.name}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {fieldError("product")}
        </div>
        <div>
          <Label htmlFor="quantity">Quantity Required</Label>
          <Input id="quantity" placeholder="e.g. 5 tons, 1 container" {...register("quantity")} />
          {fieldError("quantity")}
        </div>
        <div>
          <Label htmlFor="monthly">Monthly Requirement (optional)</Label>
          <Input id="monthly" placeholder="e.g. 20 tons / month" {...register("monthly")} />
        </div>
        <div className={variant === "export" ? "" : "sm:col-span-2"}>
          <Label htmlFor="whatsapp">WhatsApp Number</Label>
          <Input id="whatsapp" placeholder="+91 90000 00000" {...register("whatsapp")} />
          {fieldError("whatsapp")}
        </div>

        {variant === "export" && (
          <>
            <div>
              <Label htmlFor="incoterm">Preferred Incoterm</Label>
              <Select
                value={watch("incoterm")}
                onValueChange={(val) => setValue("incoterm", val)}
              >
                <SelectTrigger id="incoterm">
                  <SelectValue placeholder="Select incoterm" />
                </SelectTrigger>
                <SelectContent>
                  {incoterms.map((i) => (
                    <SelectItem key={i} value={i}>
                      {i}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="port">Target Port</Label>
              <Input id="port" placeholder="e.g. Jebel Ali, Rotterdam" {...register("port")} />
            </div>
          </>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <Button type="submit" variant="hero" size="lg" className="flex-1" disabled={isSubmitting}>
          <Send className="h-4 w-4" /> {isSubmitting ? "Sending…" : "Submit Enquiry"}
        </Button>
        <a href={buildWhatsapp()} target="_blank" rel="noreferrer">
          <Button type="button" variant="whatsapp" size="lg" className="w-full sm:w-auto">
            <MessageCircle /> WhatsApp
          </Button>
        </a>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        We respond fast — sales enquiries reach {site.emails.sales}.
      </p>
    </form>
  );
}
