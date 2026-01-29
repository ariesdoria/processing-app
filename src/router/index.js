import { createRouter, createWebHashHistory } from "vue-router";

//Processor Layout
import LoginLayout from "@/layout/LoginLayout";
import ProcessorLayout from "@/layout/ProcessorLayout";
import ScanItem from "../views/ScanItem.vue";
import ItemDetails from "../views/ItemDetails.vue";
import Price from "../views/Price.vue";
import Location from "../views/Location.vue";

import Login from "../views/Login.vue";
import Register from "../views/Register.vue";

const routes = [
  {
    path : "/",
    redirect: "/scan_item",
    component: ProcessorLayout,
    children: [
      {
        path: "/scan_item",
        name: "scan_item",
        components: { default: ScanItem },
        // meta: {
        //   requiresAuth: true,
        // }
      },
      {
        path: "/item_details",
        name: "item_details",
        components: { default: ItemDetails },
        // meta: {
        //   requiresAuth: true,
        // }
      },
      {
        path: "/price",
        name: "price",
        components: { default: Price },
        // meta: {
        //   requiresAuth: true,
        // }
      },
      {
        path: "/location",
        name: "location",
        components: { default: Location },
        // meta: {
        //   requiresAuth: true,
        // }
      }
    ]
  },
  // {
  //   path: "/",
  //   redirect: "login",
  //   component: LoginLayout,
  //   children: [
  //     {
  //       path: "/login",
  //       name: "logout",
  //       components: { default: Login },
  //       // meta: {
  //       //   requiresAuth: true
  //       // }
  //     }
  //   ]
  // },
  {
    path: "/",
    redirect: "login",
    component: LoginLayout,
    children: [
      {
        path: "/login",
        name: "login",
        components: { default: Login },
        // meta:{
        //   guest: true,
        //   requiresAuth: false
        // }
      },
      {
        path: "/register",
        name: "register",
        components: { default: Register },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  linkActiveClass: "active",
  routes,
});

// router.beforeEach((to, from, next) => {
//   console.log(to);
  
//   if(to.matched.some((record) => record.meta.requiresAuth)){
//     if(to.name !== "login" && localStorage.getItem("jwt") == null)
//     {
//       next({ name: 'login'})
//     }
//     else if(to.name === "login" && localStorage.getItem("jwt") != null)
//     {
//       next({ name: 'logout'})
//     }
//     else if(to.name === "login" && localStorage.getItem("jwt") !== "undefined")
//     {
//       next({ name: 'scan_item'})
//     }
//   }
// })

export default router;
