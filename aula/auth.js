
import{
    getAuth,
    createUserWinthEmailAndPassaword 

} from " https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";


  class auth {
    #firebaseAuth
  
  
    constructor(app){
    this.#firebaseAuth = getAuth(app); 

   }
createUser(email, senha){
    createUserWinthEmailAndPassaword(this.#firebaseAuth,email, senha)
    .then((userLogged) = >{
   console.log("Logou mesmo ?", userLogged);
}

     );
  }
}
