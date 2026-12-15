const Footer = () => {
  return (
    <footer className="py-8 
                       bg-neutral-100 
                       dark:bg-neutral-900 
                       text-neutral-700 
                       dark:text-neutral-300 
                       border-t 
                       border-neutral-300 
                       dark:border-neutral-700">
      <div className="max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="">
            © 2025 Kenil Mangukiya — All Rights Reserved
          </p>
          <p className="mt-2 text-xs text-[#64748B]">
            All trademarks and logos belong to their respective owners. Use does not imply partnership or endorsement.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
