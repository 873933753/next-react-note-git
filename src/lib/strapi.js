export async function getAllNotes() {
  const response = await fetch(`http://localhost:1337/api/notes`)
  const data = await response.json();

  const res = {};

  data.data.forEach((attributes,index) => {
    const {title, content, slug, updatedAt} = attributes;
    res[slug] = JSON.stringify({
      title,
      content,
      updateTime: updatedAt
    })
  })

  return res
}

function generateRandom8Digits() {
  let num = Math.floor(Math.random() * 90000000) + 10000000; // 生成10000000-99999999范围的随机数
  return num.toString().padStart(8, '0'); // 确保8位
}

export async function addNote(data) {
  let obj = JSON.parse(data)
  /* 为了加入uuid */
  obj.slug = generateRandom8Digits()
  const response = await fetch(`http://localhost:1337/api/notes`, {
    method: 'POST',
    headers: {
      Authorization: 'bearer e035b6186047a8e36141a629a46e8218b9d676dde985a61d9424b094921df152a0d7e986f4569fbf88b45242d9854cebcd5b2dec40c3ac0eb48c7682ddd2bc190970d526ea99701fe0a4464bbabf6ab7d296e9c4a21f5fc923d73d0b268cf3e3660df202b08b8f3e5c5a450b3835336f5f9deb1dbd5dcdc4feffaec4db6863ae',
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      data: obj
    })
  })
  const res = await response.json();
  return res.data.slug
}

export async function updateNote(uuid, data) {
  const {id} = await getNote(uuid);
  const response = await fetch(`http://localhost:1337/api/notes/${id}`, {
    method: 'PUT',
    headers: {
      Authorization: 'bearer e035b6186047a8e36141a629a46e8218b9d676dde985a61d9424b094921df152a0d7e986f4569fbf88b45242d9854cebcd5b2dec40c3ac0eb48c7682ddd2bc190970d526ea99701fe0a4464bbabf6ab7d296e9c4a21f5fc923d73d0b268cf3e3660df202b08b8f3e5c5a450b3835336f5f9deb1dbd5dcdc4feffaec4db6863ae',
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      data: JSON.parse(data)
    })
  })
  const res = await response.json()
}

export async function getNote(uuid) {
  const response = await fetch(`http://localhost:1337/api/notes?filters[slug][$eq]=${uuid}`)
  const data = await response.json();
  return {
    title: data.data[0].title,
    content: data.data[0].content,
    updateTime: data.data[0].updatedAt,
    id: data.data[0].id
  }
}

export async function delNote(uuid) {
  const {id} = await getNote(uuid);
  const response = await fetch(`http://localhost:1337/api/notes/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: 'bearer e035b6186047a8e36141a629a46e8218b9d676dde985a61d9424b094921df152a0d7e986f4569fbf88b45242d9854cebcd5b2dec40c3ac0eb48c7682ddd2bc190970d526ea99701fe0a4464bbabf6ab7d296e9c4a21f5fc923d73d0b268cf3e3660df202b08b8f3e5c5a450b3835336f5f9deb1dbd5dcdc4feffaec4db6863ae',
      "Content-Type": "application/json"
    }
  })
  const res = await response.json()
}
