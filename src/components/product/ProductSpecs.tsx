import { Product } from '@/types';

export default function ProductSpecs({ product }: { product: Product }) {
  if (!product.specs.length) return null;

  const groups = product.specs.reduce<Record<string, typeof product.specs>>(
    (acc, spec) => {
      if (!acc[spec.groupName]) acc[spec.groupName] = [];
      acc[spec.groupName].push(spec);
      return acc;
    },
    {}
  );

  return (
    <section>
      <h2 className="font-heading text-2xl font-bold mb-8">Характеристики</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {Object.entries(groups).map(([groupName, specs]) => (
          <div key={groupName}>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
              {groupName}
            </p>
            <div className="border border-[var(--border)] rounded-xl overflow-hidden">
              {specs
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((spec, i) => (
                  <div
                    key={spec.name}
                    className={`flex items-center justify-between px-4 py-3 text-sm ${
                      i % 2 === 0
                        ? 'bg-[var(--bg-secondary)]'
                        : 'bg-[var(--bg)]'
                    }`}
                  >
                    <span className="text-[var(--text-muted)]">{spec.name}</span>
                    <span className="font-medium text-right ml-4">{spec.value}</span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
