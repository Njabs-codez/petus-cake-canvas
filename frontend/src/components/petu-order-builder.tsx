import { useState } from "react";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, ShoppingBag, Sparkles, Trash2, Truck } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import {
  ADD_ON_LABELS,
  CAKE_SIZES,
  CUPCAKE_BOXES,
  FROSTING_FLAVORS,
  SAMPLE_PRICES,
  SPONGE_FLAVORS,
  calculateOrderTotal,
  createDefaultOrder,
  getEarliestReadyDate,
  getOrderPriceLines,
  isReadyDateEligible,
  type AddOnId,
  type CakeOrderDraft,
} from "@/lib/cake-order";

const addOnOptions: { id: AddOnId; description: string }[] = [
  { id: "topper", description: "Custom cake topper or mini cupcake toppers" },
  { id: "candles", description: "Number or sparkler candles" },
  { id: "metalLeaf", description: "Edible gold or silver leaf" },
  { id: "florals", description: "Fresh florals or berries" },
  { id: "sprinkles", description: "Custom-colour sprinkles or pearls" },
  { id: "chocolateDrip", description: "Dark, white, or coloured chocolate" },
  { id: "writing", description: "Custom piping or a written message" },
];

const selectClassName =
  "mt-2 h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";
const panelClassName = "rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7";

type CheckoutStep = "details" | "date" | "receipt";
type Fulfillment = "pickup" | "delivery";
type TimeWindow = "Morning · 9 AM–12 PM" | "Afternoon · 12 PM–4 PM";
type CartLine = ReturnType<typeof getOrderPriceLines>[number];

interface CartItem {
  id: string;
  order: CakeOrderDraft;
  allergyNotes: string;
  lines: CartLine[];
  total: number;
}

interface Receipt {
  items: CartItem[];
  name: string;
  email: string;
  phone: string;
  readyDate: Date;
  timeWindow: TimeWindow;
  fulfillment: Fulfillment;
  deliveryAddress: string;
  total: number;
}

function formatRand(amount: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\u00a0/g, " ");
}

function getProductName(order: CakeOrderDraft) {
  return order.productType === "cake" ? `Custom cake · ${order.cakeSize}` : `Cupcakes · box of ${order.cupcakeBox}`;
}

export function PetuOrderBuilder() {
  const [order, setOrder] = useState<CakeOrderDraft>(() => createDefaultOrder());
  const [allergyNotes, setAllergyNotes] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep | null>(null);
  const [checkoutDetails, setCheckoutDetails] = useState({ name: "", email: "", phone: "" });
  const [readyDate, setReadyDate] = useState<Date>();
  const [timeWindow, setTimeWindow] = useState<TimeWindow | "">("");
  const [fulfillment, setFulfillment] = useState<Fulfillment | "">("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const orderLines = getOrderPriceLines(order);
  const orderTotal = calculateOrderTotal(order);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.total, 0);
  const earliestReadyDate = getEarliestReadyDate();
  const cartCount = cartItems.length;

  function updateOrder<Key extends keyof CakeOrderDraft>(key: Key, value: CakeOrderDraft[Key]) {
    setOrder((current) => ({ ...current, [key]: value }));
  }

  function toggleAddOn(addOn: AddOnId, checked: boolean) {
    setOrder((current) => ({
      ...current,
      addOns: checked
        ? [...current.addOns, addOn]
        : current.addOns.filter((currentAddOn) => currentAddOn !== addOn),
    }));
  }

  function addToCart() {
    const newItem: CartItem = {
      id: `${Date.now()}-${cartItems.length}`,
      order: { ...order, addOns: [...order.addOns] },
      allergyNotes,
      lines: getOrderPriceLines(order),
      total: calculateOrderTotal(order),
    };
    setCartItems((current) => [...current, newItem]);
    setReceipt(null);
    setCartOpen(true);
  }

  function beginCheckout() {
    setCartOpen(false);
    setReadyDate(undefined);
    setTimeWindow("");
    setFulfillment("");
    setDeliveryAddress("");
    setCheckoutStep("details");
  }

  function confirmReadyDate() {
    if (!readyDate || !isReadyDateEligible(readyDate) || !timeWindow || !fulfillment) return;
    if (fulfillment === "delivery" && !deliveryAddress.trim()) return;

    const completedReceipt: Receipt = {
      items: cartItems,
      ...checkoutDetails,
      readyDate,
      timeWindow,
      fulfillment,
      deliveryAddress: deliveryAddress.trim(),
      total: cartTotal,
    };
    setReceipt(completedReceipt);
    setCartItems([]);
    setCheckoutStep("receipt");
  }

  function startAnotherOrder() {
    setCheckoutStep(null);
    setReceipt(null);
    setOrder(createDefaultOrder());
    setAllergyNotes("");
    setCheckoutDetails({ name: "", email: "", phone: "" });
    setReadyDate(undefined);
    setTimeWindow("");
    setFulfillment("");
    setDeliveryAddress("");
  }

  if (checkoutStep && receipt && checkoutStep === "receipt") {
    return (
      <section id="order" className="petu-section-anchor bg-secondary px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-brand-gold/50 bg-card p-6 shadow-lg sm:p-10">
          <div className="text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-full bg-brand-olive/10 text-brand-olive">
              <CheckCircle2 aria-hidden="true" className="size-8" />
            </div>
            <p className="petu-kicker mt-5 text-xs font-bold text-primary">Your celebration is on the calendar</p>
            <h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Order receipt</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              This is a preview receipt. Your payment was simulated and no money was charged.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-secondary/60 p-5">
              <h3 className="font-semibold">Ready-by details</h3>
              <p className="mt-3 font-medium">{format(receipt.readyDate, "EEEE, d MMMM yyyy")}</p>
              <p className="mt-1 text-sm text-muted-foreground">{receipt.timeWindow}</p>
              <p className="mt-3 text-sm font-medium">
                {receipt.fulfillment === "pickup" ? "Pickup" : "Local delivery"}
              </p>
              {receipt.fulfillment === "delivery" ? (
                <>
                  <p className="mt-1 text-sm text-muted-foreground">{receipt.deliveryAddress}</p>
                  <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    Uber courier delivery is available in Pretoria and Centurion. The courier fee is paid directly by you to Uber, is not included in this sample total, and no courier is booked by this preview.
                  </p>
                </>
              ) : null}
            </div>
            <div className="rounded-2xl bg-secondary/60 p-5">
              <h3 className="font-semibold">Customer</h3>
              <p className="mt-3 text-sm">{receipt.name}</p>
              <p className="mt-1 break-all text-sm text-muted-foreground">{receipt.email}</p>
              <p className="mt-1 text-sm text-muted-foreground">{receipt.phone}</p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-olive">
                <CheckCircle2 aria-hidden="true" className="size-4" /> Simulated payment complete
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-border p-5">
            <h3 className="font-semibold">Your order</h3>
            <div className="mt-4 space-y-5">
              {receipt.items.map((item) => (
                <div key={item.id} className="border-b border-border pb-4 last:border-0 last:pb-0">
                  <div className="flex justify-between gap-4">
                    <p className="font-medium">{getProductName(item.order)}</p>
                    <p className="shrink-0 font-semibold">{formatRand(item.total)}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.order.spongeFlavor} sponge · {item.order.frostingFlavor}
                  </p>
                  {item.order.addOns.length ? (
                    <p className="mt-1 text-sm text-muted-foreground">
                      Extras: {item.order.addOns.map((addOn) => ADD_ON_LABELS[addOn]).join(", ")}
                    </p>
                  ) : null}
                  {item.allergyNotes ? (
                    <p className="mt-2 text-sm text-muted-foreground">Allergy notes: {item.allergyNotes}</p>
                  ) : null}
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-lg font-bold">
              <span>Sample total</span>
              <span>{formatRand(receipt.total)}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Example pricing only; the baker will confirm the final quote.
            </p>
          </div>

          <button
            type="button"
            onClick={startAnotherOrder}
            className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start another order <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </section>
    );
  }

  if (checkoutStep === "details") {
    return (
      <section id="order" className="petu-section-anchor bg-secondary px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <button
            type="button"
            onClick={() => {
              setCheckoutStep(null);
              setCartOpen(true);
            }}
            className="mb-6 inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to your basket
          </button>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
            <div className={panelClassName}>
              <p className="petu-kicker text-xs font-bold text-primary">Step 1 of 2 · Contact details</p>
              <h2 className="mt-2 font-display text-4xl font-semibold">Almost there</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Add your contact details, then continue to the ready-by date. This checkout is a simulation only.
              </p>
              <form
                className="mt-6 space-y-5"
                onSubmit={(event) => {
                  event.preventDefault();
                  setCheckoutStep("date");
                }}
              >
                <div>
                  <Label htmlFor="checkout-name">Your name</Label>
                  <Input
                    id="checkout-name"
                    autoComplete="name"
                    required
                    value={checkoutDetails.name}
                    onChange={(event) => setCheckoutDetails((current) => ({ ...current, name: event.target.value }))}
                    className="mt-2 h-11 rounded-xl"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <Label htmlFor="checkout-email">Email address</Label>
                  <Input
                    id="checkout-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={checkoutDetails.email}
                    onChange={(event) => setCheckoutDetails((current) => ({ ...current, email: event.target.value }))}
                    className="mt-2 h-11 rounded-xl"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <Label htmlFor="checkout-phone">Phone number</Label>
                  <Input
                    id="checkout-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={checkoutDetails.phone}
                    onChange={(event) => setCheckoutDetails((current) => ({ ...current, phone: event.target.value }))}
                    className="mt-2 h-11 rounded-xl"
                    placeholder="Your contact number"
                  />
                </div>
                <div className="rounded-2xl border border-brand-gold/50 bg-accent/50 p-4 text-sm leading-6">
                  <p className="font-semibold">Sample checkout — no payment will be taken</p>
                  <p className="mt-1 text-muted-foreground">
                    The button below only advances this preview to date selection. No card details are requested.
                  </p>
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Simulate payment <ArrowRight aria-hidden="true" className="size-4" />
                </button>
              </form>
            </div>

            <div className={`${panelClassName} h-fit`}>
              <p className="petu-kicker text-xs font-bold text-primary">Order summary</p>
              <h3 className="mt-2 font-display text-3xl font-semibold">Your basket</h3>
              <OrderSummary items={cartItems} />
              <div className="mt-5 flex justify-between border-t border-border pt-4 text-lg font-bold">
                <span>Sample total</span>
                <span>{formatRand(cartTotal)}</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Example prices only. Pickup or delivery details are selected after simulated payment.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (checkoutStep === "date") {
    const canConfirmDate =
      Boolean(readyDate && isReadyDateEligible(readyDate)) &&
      Boolean(timeWindow) &&
      Boolean(fulfillment) &&
      (fulfillment !== "delivery" || Boolean(deliveryAddress.trim()));

    return (
      <section id="order" className="petu-section-anchor bg-secondary px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 rounded-2xl border border-brand-olive/30 bg-brand-olive/10 p-4 sm:p-5">
            <p className="inline-flex items-center gap-2 font-semibold text-brand-olive">
              <CheckCircle2 aria-hidden="true" className="size-5" /> Simulated payment confirmed
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              No money was charged. Please choose a ready-by date at least three days from today to complete your preview order.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(19rem,0.95fr)]">
            <div className={panelClassName}>
              <p className="petu-kicker text-xs font-bold text-primary">Step 2 of 2 · Required</p>
              <h2 className="mt-2 font-display text-4xl font-semibold">Choose your ready-by date</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                The earliest available date is {format(earliestReadyDate, "d MMMM yyyy")}.
              </p>
              <div className="mt-5 rounded-2xl border border-border bg-background p-2 sm:p-3">
                <Calendar
                  mode="single"
                  selected={readyDate}
                  onSelect={setReadyDate}
                  disabled={(date) => !isReadyDateEligible(date)}
                  defaultMonth={earliestReadyDate}
                  initialFocus
                  className="mx-auto pointer-events-auto"
                />
              </div>
              <p className="mt-3 min-h-5 text-sm font-medium" aria-live="polite">
                {readyDate ? `Selected: ${format(readyDate, "EEEE, d MMMM yyyy")}` : "Choose a date on the calendar to continue."}
              </p>
            </div>

            <div className={`${panelClassName} h-fit`}>
              <h3 className="font-display text-3xl font-semibold">Collection details</h3>
              <div className="mt-5">
                <Label>Choose a time window</Label>
                <div className="mt-2 grid gap-2">
                  {(["Morning · 9 AM–12 PM", "Afternoon · 12 PM–4 PM"] as const).map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      aria-pressed={timeWindow === slot}
                      onClick={() => setTimeWindow(slot)}
                      className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 text-left text-sm font-medium transition-colors ${
                        timeWindow === slot
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border bg-background text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      <Clock3 aria-hidden="true" className="size-4 shrink-0" /> {slot}
                    </button>
                  ))}
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className="text-sm font-medium">Pickup or local delivery?</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {([
                    ["pickup", "Pickup", "Collect your order"],
                    ["delivery", "Local delivery", "Pretoria & Centurion · Uber courier"],
                  ] as const).map(([value, title, description]) => (
                    <label
                      key={value}
                      className={`flex min-h-[5.25rem] cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${
                        fulfillment === value ? "border-primary bg-primary/10" : "border-border bg-background hover:bg-secondary"
                      }`}
                    >
                      <input
                        type="radio"
                        name="fulfillment"
                        value={value}
                        checked={fulfillment === value}
                        onChange={() => setFulfillment(value)}
                        className="mt-1 size-4 accent-primary"
                      />
                      <span>
                        <span className="block text-sm font-semibold">{title}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">{description}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {fulfillment === "delivery" ? (
                <div className="mt-4 rounded-2xl border border-brand-gold/40 bg-accent/40 p-4">
                  <Label htmlFor="delivery-address">Delivery address</Label>
                  <Input
                    id="delivery-address"
                    autoComplete="street-address"
                    required
                    value={deliveryAddress}
                    onChange={(event) => setDeliveryAddress(event.target.value)}
                    className="mt-2 h-11 rounded-xl bg-background"
                    placeholder="Street address and suburb"
                  />
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    For Pretoria and Centurion, the Uber courier fee is set by Uber and paid directly by you to Uber. It is separate from this sample total; this preview does not book a courier.
                  </p>
                </div>
              ) : null}

              <div className="mt-6 rounded-2xl border border-border bg-background p-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">Sample order total</span>
                  <span className="font-bold">{formatRand(cartTotal)}</span>
                </div>
                {fulfillment === "delivery" ? (
                  <p className="mt-2 text-xs text-muted-foreground">If you choose delivery, the Uber courier fee is paid directly by you to Uber and is not included.</p>
                ) : null}
              </div>
              <button
                type="button"
                disabled={!canConfirmDate}
                onClick={confirmReadyDate}
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Confirm date <CheckCircle2 aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="petu-section-anchor bg-secondary px-4 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="petu-kicker text-xs font-bold text-primary">Your celebration, your design</p>
          <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Make it your own</h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            Choose a cake or cupcakes, add the details you love, and see an example total as you go.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-brand-gold/50 bg-card px-4 py-2 text-xs font-semibold text-muted-foreground">
            <Sparkles aria-hidden="true" className="size-4 text-brand-gold" /> Sample prices in rand · checkout is simulated
          </p>
        </div>

        <div className="mt-9 grid items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.75fr)]">
          <div className="space-y-5">
            <div className={panelClassName}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="petu-kicker text-[0.65rem] font-bold text-primary">Step 1</p>
                  <h3 className="mt-1 font-display text-3xl font-semibold">Choose your treat</h3>
                </div>
                <ShoppingBag aria-hidden="true" className="mt-1 size-5 text-primary" />
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  aria-pressed={order.productType === "cake"}
                  onClick={() => updateOrder("productType", "cake")}
                  className={`rounded-2xl border p-4 text-left transition-colors ${
                    order.productType === "cake" ? "border-primary bg-primary/10" : "border-border bg-background hover:bg-secondary"
                  }`}
                >
                  <span className="block font-semibold">Custom cake</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Choose a size for your celebration</span>
                </button>
                <button
                  type="button"
                  aria-pressed={order.productType === "cupcakes"}
                  onClick={() => updateOrder("productType", "cupcakes")}
                  className={`rounded-2xl border p-4 text-left transition-colors ${
                    order.productType === "cupcakes" ? "border-primary bg-primary/10" : "border-border bg-background hover:bg-secondary"
                  }`}
                >
                  <span className="block font-semibold">Cupcakes</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Choose a box size to share</span>
                </button>
              </div>

              <div className="mt-5">
                <Label>{order.productType === "cake" ? "Cake size" : "Cupcake box"}</Label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {order.productType === "cake"
                    ? CAKE_SIZES.map((size) => (
                        <button
                          key={size}
                          type="button"
                          aria-pressed={order.cakeSize === size}
                          onClick={() => updateOrder("cakeSize", size)}
                          className={`rounded-xl border p-3 text-center transition-colors ${
                            order.cakeSize === size ? "border-primary bg-primary/10" : "border-border bg-background hover:bg-secondary"
                          }`}
                        >
                          <span className="block text-sm font-semibold">{size}</span>
                          <span className="mt-1 block text-xs text-muted-foreground">{formatRand(SAMPLE_PRICES.cakes[size])}</span>
                        </button>
                      ))
                    : CUPCAKE_BOXES.map((box) => (
                        <button
                          key={box}
                          type="button"
                          aria-pressed={order.cupcakeBox === box}
                          onClick={() => updateOrder("cupcakeBox", box)}
                          className={`rounded-xl border p-3 text-center transition-colors ${
                            order.cupcakeBox === box ? "border-primary bg-primary/10" : "border-border bg-background hover:bg-secondary"
                          }`}
                        >
                          <span className="block text-sm font-semibold">Box of {box}</span>
                          <span className="mt-1 block text-xs text-muted-foreground">{formatRand(SAMPLE_PRICES.cupcakes[box])}</span>
                        </button>
                      ))}
                </div>
              </div>
            </div>

            <div className={panelClassName}>
              <p className="petu-kicker text-[0.65rem] font-bold text-primary">Step 2</p>
              <h3 className="mt-1 font-display text-3xl font-semibold">Pick your flavours</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="sponge-flavor">Sponge flavour</Label>
                  <select
                    id="sponge-flavor"
                    value={order.spongeFlavor}
                    onChange={(event) => updateOrder("spongeFlavor", event.target.value as CakeOrderDraft["spongeFlavor"])}
                    className={selectClassName}
                  >
                    {SPONGE_FLAVORS.map((flavor) => <option key={flavor}>{flavor}</option>)}
                  </select>
                </div>
                <div>
                  <Label htmlFor="frosting-flavor">Frosting</Label>
                  <select
                    id="frosting-flavor"
                    value={order.frostingFlavor}
                    onChange={(event) => updateOrder("frostingFlavor", event.target.value as CakeOrderDraft["frostingFlavor"])}
                    className={selectClassName}
                  >
                    {FROSTING_FLAVORS.map((flavor) => <option key={flavor}>{flavor}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className={panelClassName}>
              <p className="petu-kicker text-[0.65rem] font-bold text-primary">Step 3</p>
              <h3 className="mt-1 font-display text-3xl font-semibold">Add the finishing touches</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Choose any extras you would like to discuss with Petu.</p>
              <div className="mt-5 space-y-3">
                {addOnOptions.map((option) => {
                  const checked = order.addOns.includes(option.id);
                  return (
                    <div key={option.id} className="rounded-2xl border border-border bg-background p-4">
                      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3">
                        <Checkbox
                          id={`addon-${option.id}`}
                          checked={checked}
                          onCheckedChange={(value) => toggleAddOn(option.id, value === true)}
                          className="mt-0.5 size-5"
                        />
                        <label htmlFor={`addon-${option.id}`} className="min-w-0 cursor-pointer">
                          <span className="block text-sm font-semibold">{ADD_ON_LABELS[option.id]}</span>
                          <span className="mt-1 block text-xs leading-5 text-muted-foreground">{option.description}</span>
                        </label>
                        <span className="shrink-0 text-sm font-semibold">+{formatRand(SAMPLE_PRICES.addOns[option.id])}</span>
                      </div>
                      {checked ? <AddOnDetails order={order} updateOrder={updateOrder} addOn={option.id} /> : null}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={panelClassName}>
              <p className="petu-kicker text-[0.65rem] font-bold text-primary">Step 4</p>
              <h3 className="mt-1 font-display text-3xl font-semibold">Anything Petu should know?</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Share allergies, dietary needs, or other important notes. Please confirm suitability with the baker.
              </p>
              <Textarea
                value={allergyNotes}
                onChange={(event) => setAllergyNotes(event.target.value)}
                maxLength={500}
                className="mt-4 min-h-28 rounded-2xl bg-background"
                placeholder="Allergies or dietary notes"
                aria-label="Allergies or dietary notes"
              />
            </div>
          </div>

          <aside className={`${panelClassName} lg:sticky lg:top-24`} aria-label="Your sample order summary">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="petu-kicker text-[0.65rem] font-bold text-primary">Your order</p>
                <h3 className="mt-1 font-display text-3xl font-semibold">A little preview</h3>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label={`Open basket, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
                className="relative grid size-11 shrink-0 place-items-center rounded-full border border-border bg-background transition-colors hover:bg-secondary"
              >
                <ShoppingBag aria-hidden="true" className="size-5" />
                {cartCount ? (
                  <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
                    {cartCount}
                  </span>
                ) : null}
              </button>
            </div>
            <div className="mt-5 rounded-2xl bg-secondary/60 p-4">
              <p className="font-semibold">{getProductName(order)}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {order.spongeFlavor} sponge · {order.frostingFlavor}
              </p>
            </div>
            <div className="mt-5 space-y-3">
              {orderLines.map((line, index) => (
                <div key={`${line.label}-${index}`} className="flex justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">{line.label}</span>
                  <span className="shrink-0 font-medium">{formatRand(line.amount)}</span>
                </div>
              ))}
              <div className="flex justify-between border-t border-border pt-4 text-lg font-bold">
                <span>Sample total</span>
                <span>{formatRand(orderTotal)}</span>
              </div>
            </div>
            <p className="mt-4 rounded-xl border border-brand-gold/40 bg-accent/40 p-3 text-xs leading-5 text-muted-foreground">
              Example pricing for planning only. Petu will confirm your final quote and availability.
            </p>
            <button
              type="button"
              onClick={addToCart}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Add to basket <ArrowRight aria-hidden="true" className="size-4" />
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">No real payment is processed in this preview.</p>
          </aside>
        </div>
      </div>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="w-full max-w-lg overflow-y-auto p-5 sm:p-7">
          <SheetHeader className="pr-8 text-left">
            <SheetTitle className="font-display text-3xl">Your basket</SheetTitle>
            <SheetDescription>
              {cartCount ? `${cartCount} ${cartCount === 1 ? "custom order" : "custom orders"} · example prices in rand` : "Your basket is waiting for something sweet."}
            </SheetDescription>
          </SheetHeader>
          {cartItems.length ? (
            <>
              <div className="mt-7 space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold">{getProductName(item.order)}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.order.spongeFlavor} · {item.order.frostingFlavor}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${getProductName(item.order)} from basket`}
                        onClick={() => setCartItems((current) => current.filter((entry) => entry.id !== item.id))}
                        className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 aria-hidden="true" className="size-4" />
                      </button>
                    </div>
                    {item.order.addOns.length ? (
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        {item.order.addOns.map((addOn) => ADD_ON_LABELS[addOn]).join(" · ")}
                      </p>
                    ) : null}
                    <p className="mt-3 border-t border-border pt-3 text-right font-semibold">{formatRand(item.total)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-border pt-5">
                <div className="flex justify-between text-lg font-bold">
                  <span>Sample total</span>
                  <span>{formatRand(cartTotal)}</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  Example prices only. For delivery in Pretoria or Centurion, the Uber courier fee is paid directly by the customer to Uber and is not included.
                </p>
                <button
                  type="button"
                  onClick={beginCheckout}
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Continue to checkout <ArrowRight aria-hidden="true" className="size-4" />
                </button>
                <p className="mt-3 text-center text-xs text-muted-foreground">Simulated checkout · no charge</p>
              </div>
            </>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-brand-gold/60 bg-secondary/50 px-5 py-10 text-center">
              <ShoppingBag aria-hidden="true" className="mx-auto size-8 text-primary" />
              <p className="mt-3 font-semibold">Your basket is empty</p>
              <p className="mt-1 text-sm text-muted-foreground">Add a cake or cupcake design to get started.</p>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </section>
  );
}

function AddOnDetails({
  order,
  updateOrder,
  addOn,
}: {
  order: CakeOrderDraft;
  updateOrder: <Key extends keyof CakeOrderDraft>(key: Key, value: CakeOrderDraft[Key]) => void;
  addOn: AddOnId;
}) {
  const fieldClassName = "mt-3 rounded-xl bg-card";

  if (addOn === "topper") {
    return (
      <div className="mt-4 border-t border-border pt-3">
        <Label htmlFor="topper-text">Wording for the topper</Label>
        <Input
          id="topper-text"
          value={order.topperText}
          onChange={(event) => updateOrder("topperText", event.target.value)}
          maxLength={40}
          placeholder="e.g. Happy birthday, Mia!"
          className={fieldClassName}
        />
      </div>
    );
  }

  if (addOn === "candles") {
    return (
      <div className="mt-4 border-t border-border pt-3">
        <Label htmlFor="candle-style">Candle style</Label>
        <select
          id="candle-style"
          value={order.candleStyle}
          onChange={(event) => updateOrder("candleStyle", event.target.value as CakeOrderDraft["candleStyle"])}
          className={selectClassName}
        >
          <option>Number candles</option>
          <option>Sparkler candles</option>
        </select>
      </div>
    );
  }

  if (addOn === "metalLeaf") {
    return (
      <div className="mt-4 border-t border-border pt-3">
        <Label htmlFor="metal-tone">Metallic colour</Label>
        <select
          id="metal-tone"
          value={order.metalTone}
          onChange={(event) => updateOrder("metalTone", event.target.value as CakeOrderDraft["metalTone"])}
          className={selectClassName}
        >
          <option>Gold</option>
          <option>Silver</option>
        </select>
      </div>
    );
  }

  if (addOn === "florals") {
    return (
      <div className="mt-4 border-t border-border pt-3">
        <Label htmlFor="floral-style">Finishing choice</Label>
        <select
          id="floral-style"
          value={order.floralStyle}
          onChange={(event) => updateOrder("floralStyle", event.target.value as CakeOrderDraft["floralStyle"])}
          className={selectClassName}
        >
          <option>Fresh florals</option>
          <option>Berries</option>
        </select>
      </div>
    );
  }

  if (addOn === "sprinkles") {
    return (
      <div className="mt-4 border-t border-border pt-3">
        <Label htmlFor="sprinkle-colours">Colours or style</Label>
        <Input
          id="sprinkle-colours"
          value={order.sprinkleColors}
          onChange={(event) => updateOrder("sprinkleColors", event.target.value)}
          maxLength={60}
          placeholder="e.g. blush, ivory and gold pearls"
          className={fieldClassName}
        />
      </div>
    );
  }

  if (addOn === "chocolateDrip") {
    return (
      <div className="mt-4 border-t border-border pt-3">
        <Label htmlFor="drip-style">Drip colour</Label>
        <select
          id="drip-style"
          value={order.dripStyle}
          onChange={(event) => updateOrder("dripStyle", event.target.value as CakeOrderDraft["dripStyle"])}
          className={selectClassName}
        >
          <option>Dark chocolate</option>
          <option>White chocolate</option>
          <option>Colored</option>
        </select>
      </div>
    );
  }

  return (
    <div className="mt-4 border-t border-border pt-3">
      <Label htmlFor="writing-message">Piping or writing message</Label>
      <Input
        id="writing-message"
        value={order.writingMessage}
        onChange={(event) => updateOrder("writingMessage", event.target.value)}
        maxLength={60}
        placeholder="e.g. Congratulations!"
        className={fieldClassName}
      />
    </div>
  );
}

function OrderSummary({ items }: { items: CartItem[] }) {
  return (
    <div className="mt-4 space-y-5">
      {items.map((item) => (
        <div key={item.id} className="border-b border-border pb-4 last:border-0 last:pb-0">
          <div className="flex justify-between gap-3 text-sm">
            <span className="font-medium">{getProductName(item.order)}</span>
            <span className="shrink-0 font-semibold">{formatRand(item.total)}</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {item.order.spongeFlavor} sponge · {item.order.frostingFlavor}
          </p>
          {item.order.addOns.length ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {item.order.addOns.map((addOn) => ADD_ON_LABELS[addOn]).join(", ")}
            </p>
          ) : null}
          {item.allergyNotes ? <p className="mt-2 text-xs text-muted-foreground">Allergy notes: {item.allergyNotes}</p> : null}
        </div>
      ))}
    </div>
  );
}