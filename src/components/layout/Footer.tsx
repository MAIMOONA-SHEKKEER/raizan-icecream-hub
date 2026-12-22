import Image from "next/image";

const Footer = () => {
  return (
    <footer className="border-t border-pink-100 bg-pink-50">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Image src="/glaze-story/glaze-ice-cream.png" alt="GLAZE Ice Cream" width={110} height={64} className="h-14 w-auto object-contain mix-blend-multiply" />
            <p className="mt-2 font-semibold text-pink-700">Raizan Ice Cream Hub</p>
            <p className="mt-2 text-sm text-zinc-600">
              Premium scoops, joyful moments, and the sweetest flavors in town.
            </p>
          </div>

          <p className="text-sm text-zinc-500">
            © 2026 Raizan Ice Cream Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
