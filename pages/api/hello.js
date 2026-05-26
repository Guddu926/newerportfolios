// Next.js API route support: https://nextjs.org/docs/api-routes/introduction



export default function handler(req, res) {
  try{
    res.status(200).json({
      user: {
        name: 'Er Rakesh raj'
      },
      meesage: 'successfully !'
    })
  }catch(err){
    res.status(200).json({ name: 'Er Rakesh raj' })
  }
  
}
