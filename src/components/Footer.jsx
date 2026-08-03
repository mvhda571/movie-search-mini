const Footer = () => {
  return (
    <footer className="border-t border-white/10 px-6 md:px-10 py-10 text-center text-xs text-white/40">
      <p>© {new Date().getFullYear()} MovieBox. Ma'lumotlar OMDB API orqali olinadi.</p>
    </footer>
  )
}

export default Footer
