import Link from 'next/link'
export default function ProductCard({p}){
  return (
    <div className="bg-white rounded-xl p-4 shadow hover:shadow-lg transition">
      <img src={p.image} alt={p.title} className="w-full h-44 object-cover rounded" />
      <h3 className="mt-3 font-bold">{p.title}</h3>
      <p className="text-sm text-gray-600">{p.short}</p>
      <div className="mt-3 flex items-center justify-between">
        <div className="font-semibold">{p.price? `₦${p.price}`:'Free'}</div>
        <Link href={`/product/${p.id}`}><a className="px-3 py-1 bg-[#5b3a29] text-white rounded">View</a></Link>
      </div>
    </div>
  )
}
