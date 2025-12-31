import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/AIeducation.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “AI makes learning easier for young students.<br/>

It can give each child lessons that fit just their needs, like a personal teacher. <br/>If a student finds math hard, the AI can give them extra help. If another is ahead, it can give them a new challenge.

It also helps teachers by checking homework quickly and showing which students need more attention.<br/>

Learning can be more fun with AI, using games and interactive stories that teach reading or science.<br/>

In short, AI helps make sure no student is left behind and each one can learn at their own best speed.

.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Zeenat
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff AI, PAIB, Bhowana
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page