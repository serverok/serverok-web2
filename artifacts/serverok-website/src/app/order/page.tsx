import { OrderForm } from "./order-form";

export const metadata = {
  title: "Order — ServerOK",
  description: "Get started with ServerOK Linux server management. Choose a plan and submit your order.",
};

export default function OrderPage() {
  return (
    <div className="flex flex-col">
      <section className="py-16 bg-slate-50">
        <div className="container max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-5">
            Get started today
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Place your order</h1>
          <p className="text-slate-600 text-lg">
            Fill in the details below and we'll have an engineer review your setup and reach out within a few hours.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container max-w-2xl mx-auto">
          <OrderForm />
        </div>
      </section>
    </div>
  );
}
