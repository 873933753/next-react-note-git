import Note from "@/components/Note";
import { getNote } from "@/lib/prisma";
import { sleep } from '@/lib/utils';

export default async function NotePage({params}){
  const {id: noteId} = await params
  const note = await getNote(noteId)

  // 为了让效果更加明显，我们添加了一个 sleep 函数y增加请求时间：
  await sleep(3000);

  return note ==null ?(
    <div className="note--empty-state">
      <span className="note-text--empty-state">
        Click a note on the left to view something! 🥺
      </span>
    </div>
  ):(
    <Note noteId={noteId} note = {note} />
  )
}