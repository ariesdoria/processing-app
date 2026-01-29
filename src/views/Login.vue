<template>
  <!-- LOGIN CONFIRMATION -->
  <modal v-model:show="empty_email_password_modal" modal-classes="modal-danger" modal-content-classes="bg-gradient-danger">
    <template v-slot:header>
      <h5 class="modal-title" id="exampleModalLabel">Missing Email or Password</h5>
    </template>
    <p class="text-center">Please enter your email and password to proceed.</p>
    <template v-slot:footer>
    </template>
  </modal>

  <modal v-model:show="wrong_password_modal" modal-classes="modal-danger" modal-content-classes="bg-gradient-danger">
    <template v-slot:header>
      <h5 class="modal-title" id="exampleModalLabel">Incorrect Password</h5>
    </template>
    <p class="text-center">The password you entered is incorrect. Please try again.</p>
    <template v-slot:footer>
    </template>
  </modal>

  <modal v-model:show="no_account_modal" modal-classes="modal-danger" modal-content-classes="bg-gradient-danger">
    <template v-slot:header>
      <h5 class="modal-title" id="exampleModalLabel">No account found</h5>
    </template>
    <p class="text-center">No account found using the email and password you entered.</p>
    <template v-slot:footer>
    </template>
  </modal>
  <!-- END LOGIN CONFIRMATION -->

  <div class="row justify-content-center">
    <div class="col-lg-5 col-md-7 login-container">
      <div class="card bg-secondary shadow border-0">
        <div class="card-body px-lg-5 py-lg-5">
          <div class="text-center text-muted mb-4">
            <small>Login to your USellX account</small>
          </div>
          <form role="form" @submit.prevent="handleSubmit()">
            <base-input
              formClasses="input-group-alternative mb-3 email-password-input login-input"
              placeholder="Email"
              addon-left-icon="ni ni-email-83"
              v-model="email"
            >
            </base-input>

            <base-input
              formClasses="input-group-alternative mb-3 email-password-input"
              placeholder="Password"
              type="password"
              addon-left-icon="ni ni-lock-circle-open"
              v-model="password"
            >
            </base-input>

            <base-checkbox class="custom-control-alternative">
              <span class="text-muted">Remember me</span>
            </base-checkbox>
            <div class="text-center">
              <base-button type="primary" native-type="submit" class="my-4">Login</base-button>
            </div>
          </form>
        </div>
      </div>
      <div class="row mt-3">
        <div class="col-12 text-center">
          <a href="#" class="text-primary"><small>Forgot password?</small></a>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import axios from "axios";

export default {
  name: "login",
  data() {
    return {
        email: "processor@vivmo.co",
        password: "123456",
        //confirmation dialogs for login
        empty_email_password_modal: false,
        no_account_modal: false,
        wrong_password_modal: false,
    };
  },
  methods:{
    handleSubmit(){
      const https = require('https');

      const formData = new FormData();
      formData.append('email', this.email);
      formData.append('password', this.password);

      const agent = new https.Agent({ rejectUnauthorized: false });

      const requestOptions = {
        headers: {
          'Content-Type': "application/x-www-form-urlencoded",
          'httpsAgent': agent
        }
      }

      const session_url = "https://dev.usellx.com/api/v1/Auth";

      if(this.email == "" && this.password == "")
      {
        
        axios.post(session_url, formData, requestOptions)
          .then((response) => {
            console.log(response)
            console.log(response.data.message)

            this.empty_email_password_modal = true;

            localStorage.setItem('message', response.data.message)

            if(localStorage.getItem("jwt") == null){
              if(this.$route.params.nextUrl == null)
              {
                console.log(response.data.message)
              }
            }
          }).catch((error) => {
            console.log(error)
          })
      }
      else if(this.email == "" || this.password == "")
      {
        axios.post(session_url, formData, requestOptions)
          .then((response) => {
            console.log(response)
            console.log(response.data.message)

            this.empty_email_password_modal = true;

            localStorage.setItem('message', response.data.message)

            if(localStorage.getItem('jwt') == null){
              if(this.$route.params.nextUrl == null)
              {
                console.log(response.data.message)
              }
            }
          }).catch((error) => {
            console.log(error)
          })
      }
      else if(this.email !== "processor@vivmo.co" && this.password !== "123456")
      {
        axios.post(session_url, formData, requestOptions)
          .then((response) => {
            console.log(response)
            console.log(response.data.message)

            this.no_account_modal = true;

            localStorage.setItem('message', response.data.message)

            if(localStorage.getItem('jwt') == null){
              if(this.$route.params.nextUrl == null)
              {
                console.log(response.data.message)
              }
            }
          }).catch((error) => {
            console.log(error)
          })
      }
      else {
        axios.post(session_url, formData, requestOptions)
          .then((response) => {
            console.log(response)
            console.log(response.data.message)
            
            localStorage.setItem('jwt', response.data.jwt)
            localStorage.setItem('user_name', response.data.profile.name)

            if(localStorage.getItem('jwt') != null)
            {
              if(this.$route.params.nextUrl != null)
              {
                this.$router.push(this.$route.params.nextUrl)
              } else {
                this.$router.push('scan_item')
              }
            }
          }).catch((error) => {
            console.log(error)
          })
      }
    }
  },
  created(){
    this.email = "";
    this.password = "";
    //Clear the localStorage on pageload
    localStorage.clear('jwt');
    localStorage.clear('user_name');
    localStorage.clear('item_id');
  }
};
</script>

<style>
@media screen and (max-width:1024px) {
  .email-password-input{
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
  }
}
@media screen and (max-width:768px) {
  .email-password-input{
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
  }
}
@media screen and (max-width:375px) {
  .login-container{
    padding-left:35px !important;
    padding-right:35px !important;
  }
}
</style>
