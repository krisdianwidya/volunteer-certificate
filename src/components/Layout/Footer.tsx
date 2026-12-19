import React from "react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 md:flex-row md:px-6">
        <p>&copy; {currentYear} E-Sertifikat GKJW Kertorejo</p>
        <p className="font-medium text-slate-400">
          Catatan pelayanan & apresiasi volunteer
        </p>
      </div>
    </footer>
  );
};

export default Footer;
