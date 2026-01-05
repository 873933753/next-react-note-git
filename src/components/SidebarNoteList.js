// import dayjs from "dayjs"
import SidebarNoteItem from "./SidebarNoteItem"
import { getAllNotes } from '@/lib/prisma'
import { sleep } from '@/lib/utils';

export default async function SidebarNoteList(){
  // 为了让效果更加明显，我们添加了一个 sleep 函数y增加请求时间：
  await sleep(3000);
  const notes = await getAllNotes()
  const arr = Object.entries(notes)
  return arr.length ? (
    <ul className="notes-list">
      {
        arr.map(([noteId,note]) => {
          const {title,updateTime} = JSON.parse(note)
          return (
            <li key={noteId}>
              {/* <header className="sidebar-note-header">
                <strong>{title}</strong>
                <small>{dayjs(updateTime).format('YYYY-MM-DD HH:mm:ss')}</small>
              </header> */}
              <SidebarNoteItem noteId={noteId} note={JSON.parse(note)} />
            </li>
          )
        })
      }
    </ul>
  ):(
    <div className="notes-empty">
      {'No notes created yet!'}
    </div>
  )
}