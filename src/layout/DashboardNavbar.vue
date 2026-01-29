<template>
  <base-nav
    class="navbar-expand-lg navbar-absolute bg- navbar navbar-top border-bottom navbar-expand bg-gradient-info navbar-dark"
    id="navbar-main"
    :show-toggle-button="false"
    expand
  >
    <ul class="navbar-nav align-items-center d-none d-md-flex ml-lg-auto ml-md-auto">
      <li class="nav-item dropdown">
        <base-dropdown class="nav-link pr-0">
          <template v-slot:title>
            <div class="media align-items-center">
              <span class="avatar avatar-sm rounded-circle">
                <img
                  alt="Image placeholder"
                  src="img/theme/team-4-800x800.jpg"
                />
              </span>
              <div class="media-body ml-2 d-none d-lg-block">
                <span class="mb-0 text-sm font-weight-bold">{{ user_name }}</span>
              </div>
            </div>
          </template>
          <!-- <router-link to="/login" class="dropdown-item">
            <i class="ni ni-user-run"></i>
            <span>Logout</span>
          </router-link> -->
          <a class="dropdown-item" @click="logOut">
            <i class="ni ni-user-run"></i>
            <span>Logout</span>
          </a>
        </base-dropdown>
      </li>
    </ul>
  </base-nav>
</template>

<script>

export default {
  data() {
    return {
      activeNotifications: false,
      showMenu: false,
      searchQuery: "",
      //User Details
      user_name: ''
    };
  },
  methods: {
    toggleSidebar() {
      this.$sidebar.displaySidebar(!this.$sidebar.showSidebar);
    },
    hideSidebar() {
      this.$sidebar.displaySidebar(false);
    },
    toggleMenu() {
      this.showMenu = !this.showMenu;
    },
    logOut(){
      localStorage.clear();
      this.$router.push('/login');
    }
  },
  created(){
    if(localStorage.getItem('jwt') == null)
    {
      this.$router.push('login')
    } else {
      this.user_name = localStorage.getItem('user_name');   
    }
  }
};
</script>
<style>
@media screen and (max-width: 1080px){
  .dropdown-menu{
    left:-20% !important;
  }
  .navbar{
    padding: 0.8rem 0.8rem !important;
  }
}
@media screen and (max-width: 812px) {
  .dropdown-menu{
    left:-200% !important;
  }
  .navbar{
    padding: 0.8rem 0.8rem !important;
  }
}
@media screen and (max-width: 375px) {
  .main-content .navbar-top{
    display:none !important;
  }
}
</style>
