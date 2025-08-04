export default function Footer() {
  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between bg-[#e0dcdc] px-6 py-4 text-sm text-gray-700">
      <span className="font-semibold mb-2 sm:mb-0">© 2025 ATLUS</span>
      <ul className="flex gap-4">
        <li className="hover:underline cursor-pointer">Privacy & Cookies</li>
        <li className="hover:underline cursor-pointer">Terms & Conditions</li>
        <li className="hover:underline cursor-pointer">Accessibility</li>
      </ul>
    </footer>
  );
}
