import { useState } from 'react'
import { FiSend, FiThumbsUp, FiMessageCircle } from 'react-icons/fi'

const avatarUrl = (name) =>
  `https://ui-avatars.com/api/?background=random&color=fff&name=${encodeURIComponent(name)}`

const seedComments = [
  {
    id: 1,
    name: 'Diyorbek',
    text: "Juda zo'r serial, syujeti chindan ham qiziqarli va kutilmagan burilishlarga to'la.",
    time: '2 soat oldin',
  },
  {
    id: 2,
    name: 'Aziza',
    text: 'Aktyorlar o‘yini ajoyib, ayniqsa asosiy qahramon roli juda ta’sirchan chiqqan.',
    time: '5 soat oldin',
  },
  {
    id: 3,
    name: 'Sherzod',
    text: 'Keyingi mavsumni sabrsizlik bilan kutyapman!',
    time: '1 kun oldin',
  },
]

const CommentSection = ({ movieTitle }) => {
  const [comments, setComments] = useState(seedComments)
  const [draft, setDraft] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return

    console.log('[CommentSection] Yangi izoh yuborildi:', movieTitle, '->', text)

    setComments((prev) => [
      { id: Date.now(), name: 'Siz', text, time: 'hozir' },
      ...prev,
    ])
    setDraft('')
  }

  return (
    <section className="mt-12">
      <h2 className="mb-5 text-xl font-bold text-white">
        Comments <span className="text-white/40">({comments.length})</span>
      </h2>

      <form onSubmit={handleSubmit} className="mb-6 flex items-center gap-3">
        <div className="avatar flex-shrink-0">
          <div className="w-9 h-9 rounded-full">
            <img src={avatarUrl('Siz')} alt="Siz" />
          </div>
        </div>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`"${movieTitle}" haqida fikringizni yozing...`}
          className="input input-sm flex-1 rounded-full bg-neutral-900 text-white border-white/10 focus:outline-none"
        />
        <button type="submit" className="btn btn-circle btn-sm border-none bg-error text-white">
          <FiSend size={14} />
        </button>
      </form>

      <ul className="space-y-5">
        {comments.map((c) => (
          <li key={c.id} className="flex gap-3">
            <div className="avatar flex-shrink-0">
              <div className="w-10 h-10 rounded-full">
                <img src={avatarUrl(c.name)} alt={c.name} />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white">{c.name}</span>
                <span className="text-xs text-white/40">{c.time}</span>
              </div>
              <p className="mt-1 text-sm text-gray-300">{c.text}</p>
              <div className="mt-2 flex items-center gap-4 text-xs text-white/40">
                <button className="flex items-center gap-1 hover:text-white">
                  <FiThumbsUp size={12} /> Like
                </button>
                <button className="flex items-center gap-1 hover:text-white">
                  <FiMessageCircle size={12} /> Reply
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CommentSection
