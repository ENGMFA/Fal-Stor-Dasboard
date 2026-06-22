//loader
window.onload = function ()
{
  setTimeout(function ()
  {
    document.querySelector('.loader').style.display = "none";
  }, 3000);
};
// fix right sidebar toggle
let sidebar_toggle = document.getElementById('sidebar-toggle');
let sidebar = document.getElementById('sidebar');
let content = document.getElementById('content');

sidebar_toggle.addEventListener('click', function () {
  let sidebarRight = window.getComputedStyle(sidebar).right;
  if (window.innerWidth > 768)
  {
    if (sidebarRight === '0px')
    {
      sidebar.style.right = '-250px';
      content.style.marginRight = '0';
    } else
    {
      sidebar.style.right = '0px';
      content.style.marginRight = '250px';
      logo.style.width = '50px';
    }
  }
  else
  {
    if (sidebarRight === '0px')
    {
      sidebar.style.right = '-250px';
    } else
    {
      sidebar.style.right = '0';
    }
  }
});
// fix right sidebar toggle
// let sidebar_toggle = document.getElementById('sidebar-toggle');
// let sidebar = document.getElementById('sidebar');
// let content = document.getElementById('content');
// let logo = document.querySelector('.logo');
// let header = document.querySelector('header');
// let admin_name = document.getElementById('admin-name');
// let admin_role = document.getElementById('admin-role');
// let ul_items = document.querySelectorAll('.ul-sidebar li');
// let ul_i = document.querySelectorAll('.ul-sidebar li a i');

// sidebar_toggle.addEventListener('click', function ()
// {
//   let sidebarRight = window.getComputedStyle(sidebar).right;
//   //check width of the sidebar if it is 250px then set it to 0 and set content margin to 0 else set it to 250px and set content margin to 250px
//   if (sidebar.offsetWidth === 250 && window.innerWidth > 768)
//   {
//     sidebar.style.width = '0px';
//     logo.style.width = '50px';
//     ul_i.forEach(function (i) {
//       i.style.textAlign = 'center';
//       i.style.fontSize = '20px';
//     });
//     admin_name.style.fontSize = '14px';
//     admin_name.style.textWrap = 'nowrap';
//     admin_role.style.fontSize = '12px';
//     admin_role.style.textWrap = 'nowrap';
//     content.style.marginRight = '0';
//   }
//   else {
//     ul_i.forEach(function (i) {
//       i.style.textAlign = 'right';
//       i.style.fontSize = '20px';
//     });
//     sidebar.style.width = '250px';
//     admin_name.style.fontSize = '25px';
//     content.style.marginRight = '250px';
//     logo.style.width = '250px';
//   }
// });

//////////////////////////////////////////
  let messagescontainer = document.getElementById('messages-container');
  let messagesarea = document.getElementById('messages-area');

messagescontainer.addEventListener('click', function () {
  messagesarea.style.display = messagesarea.style.display === "block" ? "none" : "block";
});
// DataTable JS
// new DataTable("#example");

// DataTable Buttons

new DataTable('#example', {
  responsive: true,

  buttons: [
    {
      extend: 'copy',
      text : 'نسخ'
    },
    {
      extend: 'excel',
      text : 'تصدير اكسل'
    },
    {
      extend: 'pdf',
      text : 'ملف PDF'
    },
    {
      extend: 'print',
      text : 'طباعة'
      },
    ],
    layout: {
        topStart: 'buttons'
    }
});

// Select2 js
$(document).ready(function ()
{
  $('.js-example-basic-multiple').select2({
      tags:true
    });
});

// // publish new blog
// document.getElementById("publishBtn").addEventListener("click", function(e){

// e.preventDefault();

// let toastElement = document.getElementById("publishToast");

// let toast = new bootstrap.Toast(toastElement, {
// delay: 1000
// });

// toast.show();

// });
/////////////////////////////////////////
    

        
