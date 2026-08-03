import { FiChevronRight } from 'react-icons/fi'

const SectionHeader = ({ eyebrow, title, badge, showViewAll = true }) => {
  return (
    <div className="mb-6 flex items-end justify-between">
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-semibold tracking-widest text-error uppercase">
            {eyebrow}
          </p>
        )}
        <div className="flex items-center gap-3">
          <h2 className="text-2xl md:text-3xl font-bold text-white">{title}</h2>
          {badge !== undefined && (
            <span className="badge badge-error badge-sm text-white font-semibold">
              {badge}
            </span>
          )}
        </div>
      </div>

      {showViewAll && (
        <button
          onClick={() => console.log('[SectionHeader] "View all" bosildi:', title)}
          className="btn btn-circle btn-sm bg-white border-none hover:bg-white/80 text-black"
        >
          <FiChevronRight />
        </button>
      )}
    </div>
  )
}

export default SectionHeader
