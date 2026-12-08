import Image from 'next/image'

export default function RouteCard({
  route,
}: {
  route: any
}) {
  return (
    <div className="group rounded-[32px] overflow-hidden bg-white/5 border border-white/10 backdrop-blur-xl">
      <div className="relative h-72 overflow-hidden">
        <Image
          src={route.preview}
          alt={route.title}
          fill
          className="object-cover group-hover:scale-105 transition duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

        <div className="absolute bottom-5 left-5">
          <h3 className="text-3xl font-black">
            {route.title}
          </h3>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-3 gap-4 text-sm text-white/60">
          <div>
            <p>Distance</p>
            <h4 className="text-white font-semibold mt-1">
              {route.distance}
            </h4>
          </div>
          <div>
            <p>Description</p>
            <h4 className="text-white font-semibold mt-1">
              {route.description}
            </h4>
          </div>
          <div>
            <p>Elevation</p>
            <h4 className="text-white font-semibold mt-1">
              {route.elevation}
            </h4>
          </div>

          <div>
            <p>Points</p>
            <h4 className="text-white font-semibold mt-1">
              {route.points}
            </h4>
          </div>
        </div>
      </div>
    </div>
  )
}