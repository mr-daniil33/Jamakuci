import Header from "@/components/Header/Header";

export default function HomeLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header showLogo={false} />
      <main>{children}</main>
    </>
  );
}
