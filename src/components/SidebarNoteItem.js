import dayjs from "dayjs"
import SidebarNoteItemContent from "./SidebarNoteItemContent"

export default async function  SidebarNoteItem(props) {
  const { noteId, note } = props
  const { title, updateTime, content = '' } = note
  return(
    <div>
      <SidebarNoteItemContent
        id={noteId}
        title={note.title}
        /* 服务端向客户端传递 - 1 */
        expandedChilren={
          <p className="sidebar-note-excerpt">
            {content.substring(0,20) || <i>(No content)</i>}
          </p>
        }
      >
        {/* 服务端像客户端传递 - 2 */}
        <header className="sidebar-note-header">
          <strong>{title}</strong>
          <small>{dayjs(updateTime).format('YYYY-MM-DD HH:mm:ss')}</small>
        </header>
      </SidebarNoteItemContent>
    </div>
  )
}