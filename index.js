const express=require("express")
const app=express()
const mongoose=require("mongoose")
const Listing=require("./models/listing.js")
const path=require("path")
const method=require("method-override")
const ejsmate=require("ejs-mate")

app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))
app.use(express.urlencoded({extended:true}))
app.use(method("_method"))
app.engine("ejs",ejsmate)
app.use(express.static(path.join(__dirname,"public")))

const Port=8800
const url='mongodb://127.0.0.1:27017/wanderlust';
async function main()
{
     await mongoose.connect(url)
}
main().then(()=>
{
    console.log("connection succesfully ")
}).catch((err)=>
{
    console.log(err)
})
app.get("/",async(req,res)=>
{
    const alllisting= await Listing.find({})
    res.render("listing/index.ejs",{alllisting})
})

app.get("/",(req,res)=>
{
    res.send("welcome")
})

app.get("/listing/new",(req,res)=>
{
    res.render("listing/new.ejs")
})

app.get("/listing/:id" ,async(req,res)=>
{
    let {id}= req.params
    const listing=await Listing.findById(id);
    res.render("listing/show.ejs",{listing})
})

app.post("/listings" ,async(req,res)=>
{
    const newListing=new Listing(req.body.listing)
    await newListing.save();
    res.redirect("/listing")
})

app.get("/listing/:id/edit",async(req,res)=>
{
    let {id}= req.params
    const updatedlisting=await Listing.findById(id);
    res.render("listing/edit.ejs",{updatedlisting})
})

app.put("/listing/:id",async(req,res)=>
{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing})
    res.redirect("/listing")
})

app.delete("/listing/:id",async(req,res)=>
{
    let {id}=req.params
    let deletelisting=await Listing.findByIdAndDelete(id)
    console.log(deletelisting)
      res.redirect("/listing")
})


// app.get("/testlisting",async(req,res)=>
// {
//     let samplelist= new Listing({
//         title:"my new vila",
//         description:"near a blue beach",
//         price:7500,
//         location:"panaji, goa",
//         country:"India",

//     })
//     await  samplelist.save()
//     console.log("save data")
//     res.send("save data")
// })

app.listen(Port ,(req,res)=>
{
   console.log(`server is listing on port ${Port}`)
})