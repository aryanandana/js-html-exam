import { title } from "process"
import read from "readline"
const rl =read.createInterface({
  input: process.stdin,
  output: process.stdout,
})
let bookmap=new Map()
showmenu()

function showmenu(){
   console.log(`
    1.Add book,
    2.Issue Book,
    3.View Issued Book,
    4.Return Book,
    5.Delete Book`)}

    rl.question("Enter an option:",(opt)=>{
        switch(opt){
            case '1':
                rl.question("Enter book id:",(id)=>{
                    const bookid=Number(id)
                    if(bookmap.has(bookid)){
                        console.log("Book id already exist")
                        showmenu()
                    }
                    else{
                        rl.question("Enter book title:",(title)=>{
                            if(title.trim()!==''){
                                rl.question("Enter author name:",(author)=>{
                                    if(author.trim()!==''){
                                        bookmap.set(id,{
                                            Title:title,
                                            Author:author
                                        })
                                        console.log("Book added successfully.")
                                        showmenu()
                                    }
                                    
                                    else{
                                        console.log("Enter valid author name")
                                    }
                                })
                            }
                            else{
                                console.log("Enter valid title")
                            }
                        })
                    }
                })
                break
                case '2':
                    rl.question("Enter book id:",(id)=>{
                        const bookid=Number(id)
                        if(bookmap.has(bookid)){
                            rl.question("enter student name:",(name)=>{
                             let studentname=name
                             if(studentname.trim()!=""){
                                issued= bookmap.get(id)
                                console.log(issued)
                                console.log("Book issued .")
                             }
                             else{
                                console.log("please enter student name")
                             }
                            })
                        }
                        else{
                            console.log("Book not available")
                        }
                    })
                    break

                    case '3':
                        rl.question("Enter studentid",(id))
                        console.log(issued)
                        showmenu()
                        break

                    case '4':
                        rl.question("Enter bookid",(id)=>{
                            bookmap.set(id)
                            console.log("Added")
                        })
                        break
                    case '5':
                        rl.question("Enter bookid :",(id)=>{
                            const bookid=Number(id)
                            if(bookmap.has(bookid)){
                                delete(bookmap.id)
                                console.log("Book deleted successfully.")
                            }
                        })                   
        }
    })

    