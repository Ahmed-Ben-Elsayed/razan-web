export default function BlogLoading() {
  return (
    <main className="flex-1" aria-busy="true">
      <div aria-hidden="true" className="animate-pulse">
        <div className="bg-[#f3eee8] px-4 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="h-8 w-2/3 rounded bg-[#e5ddd3] sm:w-1/2" />
            <div className="mt-4 h-4 w-full max-w-2xl rounded bg-[#e5ddd3]" />
            <div className="mt-2 h-4 w-4/5 max-w-xl rounded bg-[#e5ddd3]" />
            <div className="mt-6 h-10 w-32 rounded bg-[#e5ddd3]" />
          </div>
        </div>

        <section className="mb-24 bg-[#fcfaf8] px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto flex max-w-[420px] gap-2.5">
              <div className="h-10 flex-1 rounded-lg bg-[#eee9e5]" />
              <div className="h-10 w-24 rounded-lg bg-[#eee9e5]" />
            </div>

            <div className="mt-6 space-y-5">
              <div className="grid overflow-hidden rounded-xl border border-[#eee9e5] bg-white p-3 sm:min-h-[287px] sm:grid-cols-[34%_minmax(0,1fr)] sm:gap-5 sm:p-4">
                <div className="aspect-[1.25] rounded-lg bg-[#eee9e5] sm:min-h-[255px]" />
                <div className="flex flex-col justify-center gap-4 py-3 sm:px-2">
                  <div className="h-8 w-28 rounded-full bg-[#eee9e5]" />
                  <div className="h-6 w-4/5 rounded bg-[#eee9e5]" />
                  <div className="h-4 w-full rounded bg-[#eee9e5]" />
                  <div className="h-4 w-3/4 rounded bg-[#eee9e5]" />
                  <div className="mt-4 h-4 w-1/3 rounded bg-[#eee9e5]" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-[#eee9e5] bg-white p-3"
                  >
                    <div className="aspect-[1.25] rounded-lg bg-[#eee9e5]" />
                    <div className="mt-4 h-5 w-4/5 rounded bg-[#eee9e5]" />
                    <div className="mt-3 h-4 w-full rounded bg-[#eee9e5]" />
                    <div className="mt-2 h-4 w-2/3 rounded bg-[#eee9e5]" />
                    <div className="mt-5 h-4 w-1/2 rounded bg-[#eee9e5]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
