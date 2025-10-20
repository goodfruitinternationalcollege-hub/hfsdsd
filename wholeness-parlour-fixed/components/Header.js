import Link from 'next/link'
import { useAuth } from '../lib/auth'
export default function Header({cartCount=0}){
  const auth = useAuth?.() || {};
  const user = auth?.user; const role = auth?.role;
  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-40 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3"><img src="/images/logo.svg" alt="WP" className="w-10 h-10"/><Link href="/"><a className="font-bold text-xl text-[#5b3a29]">Wholeness Parlour</a></Link></div>
        <nav className="flex items-center gap-3">
          <Link href="/"><a className="px-3 py-1">Home</a></Link>
          <Link href="/about"><a className="px-3 py-1">About</a></Link>
          <Link href="/zone/fiction"><a className="px-3 py-1">FictionZone</a></Link>
          <Link href="/zone/epamphlet"><a className="px-3 py-1">E-Pamphlet</a></Link>
          <Link href="/zone/biblebox"><a className="px-3 py-1">Bible Box</a></Link>
          <Link href="/zone/faithwear"><a className="px-3 py-1">Faith Wears</a></Link>
          <Link href="/cart"><a className="px-3 py-1">Cart ({cartCount})</a></Link>
          {user ? (
            <>
              <Link href="/account"><a className="px-3 py-1">Account</a></Link>
              {role==='admin' && <Link href="/admin"><a className="px-3 py-1">Admin</a></Link>}
              <button onClick={()=>auth.logout && auth.logout()} className="px-3 py-1">Sign out</button>
            </>
          ) : (
            <>
              <Link href="/login"><a className="px-3 py-1">Sign in</a></Link>
              <Link href="/signup"><a className="px-3 py-1">Sign up</a></Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
