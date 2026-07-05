import { LogOutBtn } from "../features/LogOutBtn";
import { Search } from "../features/Search";
import { Logo } from "../ui/Logo";
import { Container } from "./Container";

export function Header() {
  return (
    <div className="w-full h-auto">
      <Container>
        <div className="flex items-center justify-between">
          <Logo />
          <Search />
          <LogOutBtn />
        </div>
      </Container>
    </div>
  );
}
