import { Header } from "./Header";
import { Footer } from "./Footer";
import { EmployeeList } from "./EmployeeList";

export const Page = () => (
  <div className="App">
    <Header />
    <main>
      <h2>Employee Directory</h2>
      <EmployeeList />
    </main>
    <Footer />
  </div>
);
