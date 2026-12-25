import Header from "@/components/Header/Header";

export default function ComicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header showLogo={true} />
      <main>{children}</main>
    </>
  );
}
