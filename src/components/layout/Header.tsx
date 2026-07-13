import { LogOutBtn } from "../features/LogOutBtn";
import { Logo } from "../ui/Logo";
import { ShortLogo } from "../ui/ShortLogo";
import { UserInfo } from "../ui/UserInfo";
import { Container } from "./Container";

export function Header() {
  return (
    <div className="w-full h-auto fixed top-0 left-0 bg-card">
      <Container className="p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <ShortLogo />
            <Logo className="hidden sm:block" />
          </div>

          <div className="flex">
            <div className="w-px bg-border self-stretch mx-5"></div>
            <div className="flex items-center gap-8 min-w-0">
              <div className="truncate">
                <UserInfo />
              </div>
              <LogOutBtn />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
