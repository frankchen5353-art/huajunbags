export default function BagFactoryWebsite() {
  const products = [
    {
      title: "Leather Handbags",
      desc: "Premium women’s handbags developed for private label brands, boutiques, and wholesale distribution.",
    },
    {
      title: "Backpacks",
      desc: "Functional and stylish backpack production for business, school, travel, and lifestyle collections.",
    },
    {
      title: "Travel Bags",
      desc: "Reliable manufacturing solutions for duffel bags, weekend bags, and custom travel lines.",
    },
  ];

  const strengths = [
    "OEM & ODM Manufacturing",
    "Low MOQ with Sampling Support",
    "Strict Quality Control",
    "On-Time Global Delivery",
  ];

  const process = [
    "Inquiry & Requirement Review",
    "Sampling & Material Confirmation",
    "Mass Production",
    "Inspection & Shipment",
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">Claire Manufacturing</p>
            <h1 className="mt-1 text-lg font-semibold tracking-[0.08em]">CLAIRE BAG FACTORY</h1>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-neutral-600 md:flex">
            <a href="#about" className="transition hover:text-black">About</a>
            <a href="#products" className="transition hover:text-black">Products</a>
            <a href="#capabilities" className="transition hover:text-black">Capabilities</a>
            <a href="#contact" className="transition hover:text-black">Contact</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-neutral-500">
            Premium Bag Manufacturer in China
          </p>
          <h2 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
            Crafting High-Quality Bags for Global Brands
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            Claire Bag Factory partners with fashion brands, wholesalers, and private label businesses to deliver premium handbags,
            backpacks, and travel bags with dependable manufacturing, refined craftsmanship, and export-ready service.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-2xl bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5"
            >
              Request a Quote
            </a>
            <a
              href="#products"
              className="rounded-2xl border border-neutral-300 px-7 py-3.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50"
            >
              View Products
            </a>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {strengths.map((item) => (
              <div key={item} className="rounded-2xl border border-neutral-200 px-5 py-4 text-sm text-neutral-700 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-5 shadow-sm">
            <div className="aspect-[4/5] rounded-[1.5rem] bg-white p-4">
              <div className="flex h-full items-center justify-center rounded-[1.25rem] border border-dashed border-neutral-300 bg-neutral-100 text-center text-sm text-neutral-400">
                Replace with factory image, product hero photo,
                <br />
                or brand campaign visual
              </div>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-neutral-200 p-6 shadow-sm">
              <p className="text-3xl font-semibold">10+ Years</p>
              <p className="mt-2 text-sm text-neutral-600">Manufacturing experience in bags and accessories</p>
            </div>
            <div className="rounded-[1.75rem] border border-neutral-200 p-6 shadow-sm">
              <p className="text-3xl font-semibold">OEM / ODM</p>
              <p className="mt-2 text-sm text-neutral-600">Flexible development for custom brand collections</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-neutral-500">About Claire</p>
            <h3 className="mt-4 text-4xl font-semibold tracking-tight">A Reliable Production Partner for Your Bag Business</h3>
          </div>
          <div className="space-y-5 text-base leading-8 text-neutral-600">
            <p>
              We specialize in custom bag manufacturing for international clients who value consistency, quality, and responsive communication.
              From design development and material sourcing to sampling and bulk production, we support the full process with a practical, export-focused approach.
            </p>
            <p>
              Whether you are launching a new collection or scaling an established brand, our team helps turn concepts into market-ready products efficiently and professionally.
            </p>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-neutral-500">Product Categories</p>
            <h3 className="mt-4 text-4xl font-semibold tracking-tight">Manufactured for Market Demand</h3>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-neutral-500">
            Add your real product photos, materials, dimensions, MOQ, and target market information here to make the website more convincing for overseas buyers.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {products.map((item) => (
            <div key={item.title} className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1">
              <div className="aspect-[4/3] rounded-[1.5rem] bg-neutral-100" />
              <h4 className="mt-6 text-2xl font-semibold">{item.title}</h4>
              <p className="mt-3 text-sm leading-7 text-neutral-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="capabilities" className="bg-black py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-neutral-400">Capabilities</p>
          <h3 className="mt-4 text-4xl font-semibold tracking-tight">From Idea to Shipment</h3>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {process.map((step, index) => (
              <div key={step} className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-neutral-400">0{index + 1}</p>
                <p className="mt-4 text-xl font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-neutral-200 p-8 shadow-sm lg:grid-cols-[1fr_0.9fr] lg:p-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-neutral-500">Contact Us</p>
            <h3 className="mt-4 text-4xl font-semibold tracking-tight">Let’s Build Your Next Bag Collection</h3>
            <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-600">
              Send us your reference images, target materials, sizes, estimated quantities, or brand requirements. We will help you evaluate the best sampling and production solution for your business.
            </p>
          </div>
          <div className="grid gap-4 text-sm text-neutral-700">
            <div className="rounded-2xl bg-neutral-50 p-5">
              <p className="font-semibold text-neutral-900">Email</p>
              <p className="mt-2">sales@clairebagfactory.com</p>
            </div>
            <div className="rounded-2xl bg-neutral-50 p-5">
              <p className="font-semibold text-neutral-900">WhatsApp</p>
              <p className="mt-2">+86 138 0000 0000</p>
            </div>
            <div className="rounded-2xl bg-neutral-50 p-5">
              <p className="font-semibold text-neutral-900">Location</p>
              <p className="mt-2">China · Professional Bag Manufacturing Base</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-200 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 Claire Bag Factory. All rights reserved.</p>
          <p>Professional Website for Global Buyers</p>
        </div>
      </footer>
    </div>
  );
}
