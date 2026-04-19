import React, { useState } from 'react'
import Editor from '@/components/Editor'
import { Input, hooks, Cell, Uploader, ActionSheet, Button, NavBar, Toast } from 'react-vant'
import { Arrow } from '@react-vant/icons'
import style from './index.module.less'
import { useNavigate } from 'react-router'
import  toast  from 'react-hot-toast'
import axios from '@/api'

const actions = [
  { name: '美食' },
  { name: '旅行' },
  { name: '学习' },
  { name: '生活' },
  { name: '其他' },
]

export default function NotePublic() {

  const [state, updateState] = hooks.useSetState({
    title: '',
  })
  const navigate = useNavigate()
  const [html, setHtml] = useState('') // 编辑器内容
  const [noteimg, setNoteimg] = useState('')
  const [visable, setVisable] = useState(false)
  const [category, setCategory] = useState('美食')

  const onPublish =() => {
    if(html.length <= 11) {
      toast.error('请输入内容')
      return
    }
    if(!state.title) {
      toast.error('请输入标题')
      return
    }
    axios.post('/note-publich',{
      note_title: state.title,
      note_content: html,
      note_img: noteimg,
      note_type: category,
    }).then(res => {
      console.log('发布成功');
      
    })
  }
  const onSelect = (item) => {
    setCategory(item.name)
    setVisable(false)
  }

  return (
    <div className={style['note-public']}>
      <div className="back">
        <NavBar
          title="发布"
          leftText="返回"
          onClickLeft={() => {
            navigate(-1)
          }}
        />
      </div>
      <div className={style['editor']}>
        <Editor setHtml={setHtml} html={html}/>
      </div>
      <div className={style['note-wrap']}>
        <div className={style['note-cell']}>
          <Cell>
            <Input
              prefix="标题:"
              value={state.title}
              onChange={(title) => updateState({ title })}
              placeholder="请输入标题"
              clearable
            />
          </Cell>
        </div>
        <div className={style['note-cell']}>
          <Cell>

            <Uploader
              uploadText='上传图片'
              accept='*'
              maxCount={1}
              onChange={v => setNoteimg(v[0].url)}
            />
          </Cell>

        </div>
        <div className={style['note-cell']}>
          <Cell>
            <div className={style['select']}>
              <span>选择分类:</span>
              <span className={style['select-items']} onClick={() => setVisable(true)}>{category} <Arrow /></span>
            </div>
          </Cell>
          <ActionSheet
            actions={actions}
            onCancel={() => setVisable(false)}
            visible={visable}
            onSelect={onSelect}
          />
        </div>
      </div>
      <div className={style['btn']}>
        <Cell>
          <Button type='primary' block onClick={onPublish}>发布</Button>
        </Cell>

      </div>
    </div>
  )
}
