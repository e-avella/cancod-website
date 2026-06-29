import { Reveal } from './reveal';

export function CodePanel() {
  return (
    <Reveal>
      <div
        className="overflow-hidden rounded-[14px] border border-code-rule bg-code-bg shadow-[0_24px_60px_-28px_rgba(20,24,15,0.55),0_2px_0_rgba(0,0,0,0.2)]"
        role="img"
        aria-label="Shopify Liquid section code sample"
      >
        <div className="flex items-center gap-2 border-b border-code-rule bg-code-surface px-4 py-3">
          <span className="h-[11px] w-[11px] rounded-full bg-code-tag" />
          <span className="h-[11px] w-[11px] rounded-full bg-code-attr" />
          <span className="h-[11px] w-[11px] rounded-full bg-code-str" />
          <span className="ml-2.5 font-home-mono text-[12.5px] text-code-dim">
            sections/featured-collection.liquid
          </span>
        </div>
        <div className="flex font-home-mono text-[13px] leading-[1.85] text-code-text">
          <div
            className="select-none px-[18px] py-4 pr-3.5 text-right text-code-dim opacity-70"
            aria-hidden="true"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <pre className="overflow-x-auto whitespace-pre py-4 pl-1 pr-5">
            <span className="text-code-com">
              {
                '{% comment %} merchandising, your team controls {% endcomment %}'
              }
            </span>
            <span className="text-code-tag">{'{% '}</span>
            <span className="text-code-key">schema</span>
            <span className="text-code-tag">{' %}'}</span>
            {'\n'}
            {'{\n'}
            {'  '}
            <span className="text-code-attr">&quot;name&quot;</span>:{' '}
            <span className="text-code-str">
              &quot;Featured collection&quot;
            </span>
            ,{'\n'}
            {'  '}
            <span className="text-code-attr">&quot;settings&quot;</span>: [
            {'\n'}
            {'    { '}
            <span className="text-code-attr">&quot;type&quot;</span>:{' '}
            <span className="text-code-str">&quot;collection&quot;</span>,{' '}
            <span className="text-code-attr">&quot;id&quot;</span>:{' '}
            <span className="text-code-str">&quot;collection&quot;</span> {'}'},
            {'\n'}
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
            {'\n\n'}
            <span className="text-code-tag">{'{% '}</span>
            <span className="text-code-key">for</span> product{' '}
            <span className="text-code-key">in</span> collection.products{' '}
            <span className="text-code-tag">{'%}'}</span>
            <span className="inline-block h-[15px] w-2 animate-pulse bg-code-str align-[-2px]" />
          </pre>
        </div>
      </div>
    </Reveal>
  );
}
