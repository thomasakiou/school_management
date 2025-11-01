import {AfterViewInit, Component, OnInit} from '@angular/core';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {RouterLink} from '@angular/router';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';

declare var $: any;


@Component({
  selector: 'app-website',
  imports: [
    NgClass,
    RouterLink,
    NgForOf,
    FormsModule,
    ReactiveFormsModule,
    NgIf

  ],
  templateUrl: './website.component.html',
  styleUrl: './website.component.scss'
})
export class WebsiteComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    this.startCounters();


    ($('.attractions-carousel') as any).owlCarousel({
      autoplay: true,
      smartSpeed: 800,
      margin: 15,
      loop: true,
      center: false,
      dots: true,
      nav: true,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        768: { items: 3 },
        1200: { items: 4 }
      }
    });



    $('.header-carousel').owlCarousel({
      autoplay: true,
      smartSpeed: 1000,
      items: 1,
      dots: true,
      loop: true,
      nav: true,
      navText: [
        '<i class="fa fa-arrow-down" aria-hidden="true"></i>',
        '<i class="fa fa-arrow-down" aria-hidden="true"></i>'
      ],
      animateOut: 'slideOutDown',
      animateIn: 'slideInDown',
      mouseDrag: false,
      touchDrag: true
    });


    $('.testimonial-carousel').owlCarousel({
      autoplay: true,
      smartSpeed: 800,
      margin: 30,
      dots: true,
      loop: true,
      nav: false,
      items: 1,
      responsive: {
        0: { items: 1 },
        // 768: { items: 2 },
        // 992: { items: 3 }
      }
    });


    ($('.team-carousel') as any).owlCarousel({
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      smartSpeed: 800,
      margin: 25,
      loop: true,
      // center: false,
      dots: true,
      // nav: true,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        992: { items: 3 },
        1200: { items: 4 }
      },
      // navText: [
      //   '<i class="fas fa-chevron-left"></i>',
      //   '<i class="fas fa-chevron-right"></i>'
      // ]
    });
  }



// ===============================================
//   TEAM MEMBERS
// ===============================================
  teamMembers = [
    { name: 'John Doe', role: 'Mathematics Teacher', image: 'assets/img/img/team-1.jpeg', twitter: '#', facebook: '#', linkedin: '#' },
    { name: 'Jane Smith', role: 'Agric Teacher', image: 'assets/img/img/team-2.jpg', twitter: '#', facebook: '#', linkedin: '#' },
    { name: 'Chris Evans', role: 'Biology Teacher', image: 'assets/img/img/team-3.jpg', twitter: '#', facebook: '#', linkedin: '#' },
    { name: 'Lisa Ray', role: 'Principal', image: 'assets/img/img/team-4.jpg', twitter: '#', facebook: '#', linkedin: '#' },
    { name: 'Alex White', role: 'Proprietress', image: 'assets/img/img/team-5.jpg', twitter: '#', facebook: '#', linkedin: '#' },
    { name: 'Mary Jones', role: 'English Teacher', image: 'assets/img/img/team-6.jpg', twitter: '#', facebook: '#', linkedin: '#' }
  ];



// ===============================================
//   ATTRACTION
// ===============================================
  attractions = [
    { image: 'assets/img/img/attraction-3.jpeg', name: 'Library' },
    { image: 'assets/img/img/attraction-7.jpeg', name: 'Science Lab' },
    { image: 'assets/img/img/attraction-5.jpg', name: 'Sports Field' },
    { image: 'assets/img/img/attraction-9.jpg', name: 'Music & Arts Room' },
    { image: 'assets/img/img/attraction-8.jpg', name: 'Computer Lab' },
    { image: 'assets/img/img/attraction-10.jpg', name: 'Playground' }
  ];


// ===============================================
//   TESTIMONIALS
// ===============================================
  testimonials = [
    {
      message:
        'My child has grown so much academically and socially since joining MySchool. The teachers are amazing!',
      image: 'assets/img/img/testimonial-1.jpeg',
      name: 'Mrs. Aisha Bello',
      profession: 'Parent',
      stars: 5
    },
    {
      message:
        'I love how MySchool balances academics and extracurricular activities. My kids are always excited to learn!',
      image: 'assets/img/img/testimonial-2.jpg',
      name: 'Mr. John Okafor',
      profession: 'Parent',
      stars: 4
    },
    {
      message:
        'The staff is attentive and caring. I feel confident leaving my children here knowing they are in good hands.',
      image: 'assets/img/img/testimonial-3.jpg',
      name: 'Mrs. Funke Adeyemi',
      profession: 'Parent',
      stars: 5
    }
  ];


// ===============================================
//   FEATURES
// ===============================================
  features = [
    {
      img: 'assets/img/img/feature-4.jpeg',
      title: 'State-of-the-Art Classrooms',
      desc: 'Modern learning spaces equipped with the latest educational technology for effective learning.',
      delay: '0.2s'
    },
    {
      img: 'assets/img/img/feature-2.jpg',
      title: 'Experienced Educators',
      desc: 'Our passionate teachers inspire, guide, and support every student to reach their potential.',
      delay: '0.4s'
    },
    {
      img: 'assets/img/img/feature-1.jpg',
      title: 'Holistic Development',
      desc: 'We nurture creativity, sportsmanship, and leadership skills alongside academic excellence.',
      delay: '0.6s'
    }
  ];



// ===============================================
//   ABOUT
// ===============================================
  aboutFeatures = [
    { icon: 'fas fa-chalkboard-teacher', title: 'Expert Teachers', text: 'Highly qualified educators guiding students to excel academically and personally.' },
    { icon: 'fas fa-book-open', title: 'Modern Curriculum', text: 'A well-rounded curriculum fostering critical thinking, creativity, and problem-solving skills.' },
    { icon: 'fas fa-graduation-cap', title: 'Student Success', text: 'Focused on empowering students to achieve academic excellence and future opportunities.' },
    { icon: 'fas fa-school', title: 'Safe Campus', text: 'A secure and nurturing environment that ensures learning without distractions.' }
  ];


  aboutCounters = [
    { icon: 'fas fa-user-graduate', number: 600, suffix: '+', label: 'Graduates', bgClass: 'bg-primary', currentNumber: 0 },
    { icon: 'fas fa-award', number: 50, suffix: '+', label: 'Academic Awards', bgClass: 'bg-dark', currentNumber: 0 }
  ];


  openingHour = [
    { day: 'Monday - Thursday', time: '08:00 AM - 16:00 PM' },
    { day: 'Friday', time: '08:00 AM - 12:00 PM' },
  ];




  private startCounters(): void {
    this.aboutCounters.forEach((counter) => {
      const duration = 2000; // total duration in ms
      const increment = Math.ceil(counter.number / (duration / 10)); // increment step
      const interval = setInterval(() => {
        if (counter.currentNumber < counter.number) {
          counter.currentNumber += increment;
          if (counter.currentNumber > counter.number) {
            counter.currentNumber = counter.number;
          }
        } else {
          clearInterval(interval);
        }
      }, 30);
    });
  }

// ===============================================
//   SERVICES
// ===============================================
  services = [
    {
      icon: 'fas fa-book',
      title: 'Library & Resources',
      text: 'A modern library with books, e-resources, and study spaces to support learning and research.'
    },
    {
      icon: 'fas fa-utensils',
      title: 'Healthy Meals',
      text: 'Nutritious and balanced meals prepared fresh daily to promote students’ health and wellbeing.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Safe Campus',
      text: 'Secure facilities with 24/7 monitoring to ensure a safe learning environment for every student.'
    },
    {
      icon: 'fas fa-futbol',
      title: 'Sports & Recreation',
      text: 'Well-equipped sports grounds and activity centers for physical fitness, team sports, and recreation.'
    }
  ];


// ===============================================
//   FEE PACKAGES
// ===============================================
  feePackages = [
    {
      type: 'Full Day Program',
      description: 'Comprehensive daily classes with all academic and extracurricular activities included.',
      price: '₦260,000',
      unit: '/student',
      features: [
        'All Classes & Activities',
        'Lunch & Snacks Provided',
        'Access to Library & Labs',
        'Sports & Recreation Included',
        'Daily Supervision & Care'
      ],
      btnClass: 'btn-primary',
      bgClass: 'bg-dark',
    },
    {
      type: 'Half Day Program',
      description: 'Morning or afternoon sessions covering key subjects and activities.',
      price: '₦160,000',
      unit: '/student',
      features: [
        'Selected Classes & Activities',
        'Lunch Not Included',
        'Access to Library & Labs',
        'Limited Sports Activities',
        'Supervision During Session'
      ],
      btnClass: 'btn-light',
      bgClass: 'bg-primary text-dark',
    },
    // {
    //   type: 'After School Program',
    //   description: 'Extra-curricular enrichment and homework support for students after regular school hours.',
    //   price: '₦60,000',
    //   unit: '/student',
    //   features: [
    //     'Homework Help',
    //     'Extra-Curricular Activities',
    //     'Snacks Provided',
    //     'Supervised Study Hall',
    //     'Limited Library Access'
    //   ],
    //   btnClass: 'btn-dark',
    //   bgClass: 'bg-primary text-white',
    // }
  ];



// ===============================================
//   FOOTER
// ===============================================
  quickLinks = [
    { name: 'About Us', link: '#' },
    { name: 'Feature', link: '#' },
    { name: 'Attractions', link: '#' },
    { name: 'Tickets', link: '#' },
    { name: 'Blog', link: '#' },
    { name: 'Contact us', link: '#' }
  ];

  supportLinks = [
    { name: 'Privacy Policy', link: '#' },
    { name: 'Terms & Conditions', link: '#' },
    { name: 'Disclaimer', link: '#' },
    { name: 'Support', link: '#' },
    { name: 'FAQ', link: '#' },
    { name: 'Help', link: '#' }
  ];

  openingHours = [
    { day: 'Monday - Thursday', time: '08:00 AM - 16:00 PM' },
    { day: 'Friday', time: '08:00 AM - 12:00 PM' },
  ];
}
