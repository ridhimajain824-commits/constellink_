import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/BrandLogo';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[rgba(155,124,255,0.18)] bg-[#080B18]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-3">
          <BrandLogo />
          <p className="text-sm leading-relaxed text-[#A3AEC9]">
            Every connection creates a constellation. A local, pass-and-play cosmic
            discovery experience built for two minds sharing one sky.
          </p>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:gap-14">
          <div className="space-y-2.5">
            <p className="font-data text-xs tracking-wider text-[#9B7CFF] uppercase">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[#A3AEC9]">
              <li>
                <Link to="/how-to-play" className="transition-colors hover:text-[#42E8F5]">
                  How to Play
                </Link>
              </li>
              <li>
                <Link to="/explore" className="transition-colors hover:text-[#42E8F5]">
                  Explore
                </Link>
              </li>
              <li>
                <Link to="/universe" className="transition-colors hover:text-[#42E8F5]">
                  My Universe
                </Link>
              </li>
              <li>
                <Link to="/settings" className="transition-colors hover:text-[#42E8F5]">
                  Settings
                </Link>
              </li>
            </ul>
          </div>

          <div className="max-w-xs space-y-2.5">
            <p className="font-data text-xs tracking-wider text-[#42E8F5] uppercase">
              About This Project
            </p>
            <p className="text-sm leading-relaxed text-[#A3AEC9]">
              Constellink runs completely inside your browser using localStorage. No
              accounts, external servers, or tracking are required to play.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="font-data text-xs tracking-wider text-[#FF6EC7] uppercase">
              Team NOVA
            </p>
            <ul className="space-y-2 text-sm text-[#A3AEC9]">
              <li>Ridhima Jain</li>
              <li>Aryan Kapoor</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
