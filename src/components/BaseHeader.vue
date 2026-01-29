<template>
  <div class="header" :class="{ [`bg-${type}`]: type }">
    <div class="container-fluid mt--3" id="mt--3-second">
      <div class="header-body">
        <slot></slot>
      </div>
    </div>
    <br>
  </div>
</template>
<script>
export default {
  name: "base-header",
  props: {
    type: {
      type: String,
      default: "primary",
      description: "Header background type",
    },
  },
};
</script>
<style>
@media screen and (max-width:375px) {
  #mt--3-second{
    margin-top: -5rem !important;
    padding-right:25px !important;
    padding-left:25px !important;
  }
}
</style>
