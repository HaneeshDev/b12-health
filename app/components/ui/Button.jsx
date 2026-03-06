export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-md font-medium transition-all duration-200 
      bg-primary text-white hover:bg-primary/90 active:scale-95 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
