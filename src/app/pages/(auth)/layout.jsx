export default function AuthLayout({ children }) {
  return (
    <section className="h-auto w-auto flex flex-col justify-start items-center pt-24 mx-2 gap-4">
        {children}
    </section>
  );
}