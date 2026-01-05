'use client'
import { useParams, usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState, useTransition } from "react"

export default function  SidebarNoteItemContent(props) {
  const { id, title, expandedChilren, children } = props
  const [ isExpanded, setIsExpanded ] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const itemRef= useRef(null)
  const prams = useParams()

  const [isPending] = useTransition()
  const selectedId = pathname?.split('/')[2] || null
  const isActive = id === selectedId
  const prevTitleRef = useRef(title)

  useEffect(() => {
    if(title !== prevTitleRef){
      prevTitleRef.current = title
      itemRef.current.classList.add('flash')
    }
  },[title])

  const handleNoteItemClick = () => {
    const sidebarToggle = document.getElementById('sidebar-togggle')
    if(sidebarToggle){
      sidebarToggle.checked = true
    }
    router.push(`/note/${id}`)
  }

  const hanldeToggleClick = (e) => {
    e.stopPropagation()
    setIsExpanded(!isExpanded)
  }
  
  return(
    <div
      className={`sidebar-note-list-item ${isExpanded ? 'note-expanded': ''}`}
      ref = {itemRef}
      onAnimationEnd={() => itemRef.current.classList.remove('flash')}
    >
      {children}
      {/* item的button */}
      <button
       className="sidebar-note-open"
       onClick={handleNoteItemClick}
       style={{
        backgroundColor: isPending
          ?'var(--gray-80)'
          :isActive
            ?'var(--tertiary-blue)'
            :'',
        border: isActive
          ?'1px solid var(--primary-border)'
          :'1px solid transparent'
       }}
      >
        Open note for view
      </button>
      <button
        className="sidebar-note-toggle-expand"
        onClick={(e) => { hanldeToggleClick(e) }}
      >
        {
          isExpanded ? 
          <img src="/chevron-down.svg" alt="Expand" width='10px' height='10px' /> :
          <img src="/chevron-up.svg" alt="up" width='10px' height='10px' />
        }
      </button>
      {isExpanded && expandedChilren}
    </div>
  )
}