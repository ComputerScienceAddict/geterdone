import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MonthlyMembership from "@/components/MonthlyMembership";

export default function MembershipPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <MonthlyMembership />
      </main>
      <Footer />
    </>
  );
}
