
import read from "readline"
const rl = read.createInterface({
    input: process.stdin,
    output: process.stdout
})

let bookmap = new Map()
let issuedmap = new Map()

showmenu()

function showmenu() {
    console.log(`
    1. Add Book
    2. Issue Book
    3. View Issued Books
    4. Return Book
    5. Delete Book
    6. Exit
    `)

    rl.question("Enter an option: ", (opt) => {

        switch (opt) {
            case '1':
                rl.question("Enter book id: ", (id) => {

                    const bookid = Number(id)

                    if (bookmap.has(bookid)) {
                        console.log("Book id already exists")
                        showmenu()
                    }
                    else {
                        rl.question("Enter book title: ", (title) => {

                            if (title.trim() !== "") {

                                rl.question("Enter author name: ", (author) => {

                                    if (author.trim() !== "") {

                                        bookmap.set(bookid, {
                                            title: title,
                                            author: author
                                        })

                                        console.log("Book added successfully")
                                    }
                                    else {
                                        console.log("Enter valid author name")
                                    }

                                    showmenu()
                                })
                            }
                            else {
                                console.log("Enter valid title")
                                showmenu()
                            }
                        })
                    }
                })
                break

            
            case '2':
                rl.question("Enter book id: ", (id) => {

                    const bookid = Number(id)

                    if (bookmap.has(bookid)) {

                        if (issuedmap.has(bookid)) {
                            console.log("Book already issued")
                            showmenu()
                        }
                        else {
                            rl.question("Enter student name: ", (name) => {

                                if (name.trim() !== "") {

                                    issuedmap.set(bookid, {
                                        book: bookmap.get(bookid),
                                        student: name
                                    })

                                    console.log("Book issued successfully")
                                }
                                else {
                                    console.log("Enter valid student name")
                                }

                                showmenu()
                            })
                        }
                    }
                    else {
                        console.log("Book not available")
                        showmenu()
                    }
                })
                break

           
            case '3':

                if (issuedmap.size === 0) {
                    console.log("No books issued")
                }
                else {
                    for (let [id, details] of issuedmap) {

                        console.log("Book ID:", id)
                        console.log("Title:", details.book.title)
                        console.log("Author:", details.book.author)
                        console.log("Student:", details.student)
                       
                    }
                }

                showmenu()
                break

            
            case '4':
                rl.question("Enter book id: ", (id) => {

                    const bookid = Number(id)

                    if (issuedmap.has(bookid)) {

                        issuedmap.delete(bookid)

                        console.log("Book returned successfully")
                    }
                    else {
                        console.log("This book is not issued")
                    }

                    showmenu()
                })
                break

            
            case '5':
                rl.question("Enter book id: ", (id) => {

                    const bookid = Number(id)

                    if (bookmap.has(bookid)) {

                        if (issuedmap.has(bookid)) {
                            console.log("Cannot delete. Book is currently issued")
                        }
                        else {
                            bookmap.delete(bookid)
                            console.log("Book deleted successfully")
                        }
                    }
                    else {
                        console.log("Book not found")
                    }

                    showmenu()
                })
                break

           
            case '6':
                console.log("Exit!")
                rl.close()
                break

            default:
                console.log("Invalid option")
                showmenu()
        }
    })
}
