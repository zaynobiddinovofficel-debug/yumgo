import { IcoBack } from '../components/Icons.jsx'

export default function RestaurantInfoScreen({ onBack }) {
  return (
    <div className="flex flex-col h-full bg-white screen-enter">
      <div className="flex items-center gap-3 px-4 pt-5 pb-3">
        <button className="w-10 h-10 rounded-[13px] flex items-center justify-center" style={{ background: '#F3F3F8' }} onClick={onBack}>
          <IcoBack size={18} />
        </button>
        <h1 className="text-[20px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
          YumGo Restoran
        </h1>
      </div>

      <div className="flex-1 scroll-y px-4 pb-5">
        <div className="overflow-hidden rounded-[20px] mb-4" style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}>
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&h=600&fit=crop"
            alt="Restoran"
            className="w-full h-48 object-cover"
          />
        </div>

        <div className="bg-white rounded-[18px] p-4 mb-3" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-1" style={{ color: '#1A1A2E' }}>
            Manzil
          </p>
          <p className="text-[13px] font-body" style={{ color: '#555570' }}>
            Toshkent, Amir Temur shoh ko‘chasi 25
          </p>

          <div className="grid grid-cols-2 gap-3 mt-3">
            <InfoPill title="Ish vaqti" value="09:00 - 23:00" />
            <InfoPill title="Telefon" value="+998 90 123 45 67" />
            <InfoPill title="Yetkazish" value="18-25 daqiqa" />
            <InfoPill title="Halol" value="Ha" />
          </div>
        </div>

        <div className="bg-white rounded-[18px] p-4 mb-3" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Tavsif
          </p>
          <p className="text-[13px] font-body leading-relaxed" style={{ color: '#555570' }}>
            YumGo — zamonaviy oshxona, mahalliy taomlar va xalqaro fast-foodni birlashtirgan. Biz sifatli mahsulotlar, yorqin dizayn va tezkor
            servisni taqdim etamiz.
          </p>
        </div>

        <div className="bg-white rounded-[18px] p-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Xarita
          </p>
          <div className="w-full h-40 rounded-[14px]" style={{ background: 'linear-gradient(135deg, #FFF3C4, #FFE066)', color: '#1A1A2E' }}>
            <div className="w-full h-full flex items-center justify-center text-[32px]">🗺️</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoPill({ title, value }) {
  return (
    <div className="p-3 rounded-[14px]" style={{ background: '#F9F9FB', border: '1px solid #EFEFEF' }}>
      <p className="text-[11px] font-body" style={{ color: '#9090A8' }}>
        {title}
      </p>
      <p className="text-[13px] font-body font-semibold" style={{ color: '#1A1A2E' }}>
        {value}
      </p>
    </div>
  )
}
