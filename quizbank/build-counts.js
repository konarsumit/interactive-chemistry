const fs=require('fs'),vm=require('vm'),path=require('path');
const out={};
for(const f of fs.readdirSync(path.join(__dirname,'banks')).filter(x=>x.endsWith('.js'))){
 const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'banks',f),'utf8'),ctx);const B=ctx.window.QUIZ_BANK;
 const wr=B.questions.filter(q=>q.type==='written');
 out[B.id]={title:B.title,questions:B.questions.length,multipleChoice:B.questions.length-wr.length,written:wr.length,writtenMarks:wr.reduce((a,q)=>a+q.marks,0),topics:B.topics.filter(t=>B.questions.some(q=>q.topic===t.id)).length};
}
fs.writeFileSync(path.join(__dirname,'counts.json'),JSON.stringify(out,null,1)+'\n');console.log(out);
