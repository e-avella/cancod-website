import type { HeroSlide } from '@/data/home-page/hero-slides';

function LineNumbers({ count }: { count: number }) {
  return (
    <div
      className="select-none px-[18px] py-4 pr-3.5 text-right font-home-mono text-[12.5px] leading-[1.85] text-code-dim opacity-70"
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>{i + 1}</div>
      ))}
    </div>
  );
}

function TypedCaret() {
  return (
    <span
      className="inline-block h-[14px] w-2 animate-cursor-blink bg-code-str align-[-2px]"
      aria-hidden="true"
    />
  );
}

function CodeShell({
  filename,
  lineCount,
  children,
}: {
  filename: string;
  lineCount: number;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-code-rule bg-code-bg shadow-[0_24px_60px_-28px_rgba(20,24,15,0.55),0_2px_0_rgba(0,0,0,0.2)]">
      <div className="flex items-center gap-2 border-b border-code-rule bg-code-surface px-4 py-3">
        <span className="h-[11px] w-[11px] rounded-full bg-code-tag" />
        <span className="h-[11px] w-[11px] rounded-full bg-code-attr" />
        <span className="h-[11px] w-[11px] rounded-full bg-code-str" />
        <span className="ml-2.5 font-home-mono text-[12.5px] text-code-dim">
          {filename}
        </span>
      </div>
      <div className="flex min-h-[260px] font-home-mono text-[12.5px] leading-[1.85] text-code-text md:min-h-[300px]">
        <LineNumbers count={lineCount} />
        <pre className="overflow-x-auto whitespace-pre py-4 pl-1 pr-5">
          {children}
        </pre>
      </div>
    </div>
  );
}

function ThemeCode() {
  return (
    <CodeShell filename="sections/featured-collection.liquid" lineCount={11}>
      <span className="text-code-com">
        {'{% comment %} merchandising, your team controls {% endcomment %}'}
      </span>
      {'\n'}
      <span className="text-code-tag">{'{% '}</span>
      <span className="text-code-key">schema</span>
      <span className="text-code-tag">{' %}'}</span>
      {'\n'}
      {'{\n'}
      {'  '}
      <span className="text-code-attr">&quot;name&quot;</span>:{' '}
      <span className="text-code-str">&quot;Featured collection&quot;</span>,
      {'\n'}
      {'  '}
      <span className="text-code-attr">&quot;settings&quot;</span>: [{'\n'}
      {'    { '}
      <span className="text-code-attr">&quot;type&quot;</span>:{' '}
      <span className="text-code-str">&quot;collection&quot;</span>,{' '}
      <span className="text-code-attr">&quot;id&quot;</span>:{' '}
      <span className="text-code-str">&quot;collection&quot;</span> {'}'},{'\n'}
      {'    { '}
      <span className="text-code-attr">&quot;type&quot;</span>:{' '}
      <span className="text-code-str">&quot;range&quot;</span>,{' '}
      <span className="text-code-attr">&quot;id&quot;</span>:{' '}
      <span className="text-code-str">&quot;count&quot;</span> {'}'}
      {'\n'}
      {'  ]\n'}
      {'}\n'}
      <span className="text-code-tag">{'{% '}</span>
      <span className="text-code-key">endschema</span>
      <span className="text-code-tag">{' %}'}</span>
      {'\n'}
      <span className="text-code-tag">{'{% '}</span>
      <span className="text-code-key">for</span> product{' '}
      <span className="text-code-key">in</span> collection.products{' '}
      <span className="text-code-tag">{'%}'}</span>
      <TypedCaret />
    </CodeShell>
  );
}

function CheckoutCode() {
  return (
    <CodeShell filename="extensions/free-gift/Checkout.jsx" lineCount={13}>
      <span className="text-code-com">
        {'// adds a free-gift banner at checkout'}
      </span>
      {'\n'}
      <span className="text-code-key">import</span>{' '}
      {'{ reactExtension, Banner }'}
      {'\n'}
      {'  '}
      <span className="text-code-key">from</span>{' '}
      <span className="text-code-str">
        &quot;@shopify/ui-extensions-react/checkout&quot;
      </span>
      ;{'\n\n'}
      <span className="text-code-key">export default</span>{' '}
      <span className="text-[#CBA6F7]">reactExtension</span>({'\n'}
      {'  '}
      <span className="text-code-str">
        &quot;purchase.checkout.block.render&quot;
      </span>
      ,{'\n'}
      {'  '}
      () =&gt; &lt;<span className="text-code-tag">FreeGift</span> /&gt;,{'\n'}
      );{'\n\n'}
      <span className="text-code-key">function</span>{' '}
      <span className="text-[#CBA6F7]">FreeGift</span>() {'{'}
      {'\n'}
      {'  '}
      <span className="text-code-key">return</span> &lt;
      <span className="text-code-tag">Banner</span>{' '}
      <span className="text-code-attr">status</span>=
      <span className="text-code-str">&quot;success&quot;</span>&gt;{'\n'}
      {'    Free gift added&lt;/'}
      <span className="text-code-tag">Banner</span>&gt;;{'\n'}
      {'}'}
      <TypedCaret />
    </CodeShell>
  );
}

function FunctionsCode() {
  return (
    <CodeShell filename="extensions/volume-discount/src/run.js" lineCount={14}>
      {`// 10% off lines with 3 or more units
export function run(input) {
  const targets = input.cart.lines
    .filter((line) => line.quantity >= 3)
    .map((line) => ({ cartLine: { id: line.id } }));

  if (!targets.length) return { discounts: [] };

  return {
    discounts: [{ targets,
      value: { percentage: { value: "10.0" } } }],
    discountApplicationStrategy: "FIRST",
  };
}`}
      <TypedCaret />
    </CodeShell>
  );
}

function IntegrationsCode() {
  return (
    <CodeShell filename="webhooks/orders-create.js" lineCount={12}>
      {`// push every new order to your ERP
export async function handler(order) {
  await fetch(process.env.ERP_URL + "/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ref: order.name,
      total: order.total_price,
      skus: order.line_items.map((i) => i.sku),
    }),
  });
}`}
      <TypedCaret />
    </CodeShell>
  );
}

function TerminalCode() {
  return (
    <CodeShell filename="~/humancentric — zsh" lineCount={8}>
      <span className="text-code-dim">$</span> shopify theme push --live{'\n'}
      <span className="text-code-str">✓</span> Built theme assets{' '}
      <span className="text-code-dim">(412 files)</span>
      {'\n'}
      <span className="text-code-str">✓</span> Uploaded to
      humancentric.myshopify.com
      {'\n'}
      <span className="text-code-str">✓</span> Imported 1,204 URL redirects
      {'\n'}
      <span className="text-code-str">✓</span> Lighthouse mobile:{' '}
      <span className="text-code-str">96 / 100</span>
      {'\n'}
      <span className="text-code-str">✓</span> No broken links detected{'\n'}
      <span className="text-code-attr">→</span> Live in 8.3s{'\n'}
      <span className="text-code-dim">$</span> <TypedCaret />
    </CodeShell>
  );
}

const codePanels: Record<HeroSlide['codeVariant'], () => JSX.Element> = {
  theme: ThemeCode,
  checkout: CheckoutCode,
  functions: FunctionsCode,
  integrations: IntegrationsCode,
  terminal: TerminalCode,
};

export function HeroCodePanel({
  variant,
}: {
  variant: HeroSlide['codeVariant'];
}) {
  const Panel = codePanels[variant];
  return <Panel />;
}
