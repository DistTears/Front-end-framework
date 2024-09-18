//定义并导出

export const baseURL = ''
export const getArraySum = array=>{
  array.reduce((sum,items)=>{
    sum+=items
  },0)
}
