import { BundleBuilderProvider } from '@/components/context/BundleBuilderContext';
import ReviewPanel from '@/components/review-panel';
import Steps from '@/components/step-accordions';

const App = () => (
  <BundleBuilderProvider>
    <main className="mx-auto my-10 w-[calc(100%-120px)] desktop:w-[calc(100%-160px)] desktop:grid desktop:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] desktop:items-start desktop:gap-7.5 max-md:mx-0 max-md:mb-0 max-md:mt-0 max-md:w-full max-md:pt-7.75">
      <h1 className="hidden max-md:mx-auto max-md:mb-5 max-md:block max-md:w-[calc(100%-42px)] max-md:text-center max-md:text-[31.875px] max-md:font-gilroy-bold max-md:leading-[1.1] max-md:tracking-[-0.064px] max-md:text-[#1f1f1f]">
        Let’s get started!
      </h1>

      <section className="flex flex-col gap-3.25 max-md:gap-0">
        <Steps />
      </section>

      <ReviewPanel />
    </main>
  </BundleBuilderProvider>
);

export default App;
