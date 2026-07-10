// ========================================
// 1. القائمة المتنقلة (تحسين كامل)
// ========================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('nav ul');

if (menuToggle && navMenu) {
    // فتح وإغلاق القائمة عند الضغط على الأيقونة
    menuToggle.addEventListener('click', function (e) {
        e.stopPropagation(); // لمنع الإغلاق الفوري
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });

    // إغلاق القائمة عند الضغط على أي رابط داخلها
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (menuToggle) {
                menuToggle.classList.remove('active');
            }
        });
    });

    // إغلاق القائمة عند الضغط في أي مكان خارجها
    document.addEventListener('click', function (e) {
        const header = document.querySelector('.header-container');
        if (header && !header.contains(e.target)) {
            navMenu.classList.remove('active');
            if (menuToggle) {
                menuToggle.classList.remove('active');
            }
        }
    });

    // إغلاق القائمة عند تغيير حجم الشاشة (من هاتف لكمبيوتر)
    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            if (menuToggle) {
                menuToggle.classList.remove('active');
            }
        }
    });
}
// ========================================
// 2. بيانات المجموعات
// ========================================
const groupsData = {
    'الثالث الإعدادي': [
        'الطالب الإعدادي بنات – الأحد والأربعاء – 2:30 م (200 ج.م)',
        'الطالب الإعدادي مشتركة – الاثنين والخميس – 2:30 م (200 ج.م)',
        'لصف الثالث الإعدادي بنين – السبت والثلاثاء – 4 (200 ج.م)'
    ],
    'الأول الثانوي': [
        'لصف الأول الثانوي بنات – السبت والثلاثاء – 2:30 م (250 ج.م)',
        'لصف الأول الثانوي بنين – الاثنين والخميس – 4 (250 ج.م)'
    ],
    'الثاني الثانوي': [
        'لصف الثاني الثانوي بنات – الأحد والأربعاء – 4 (300 ج.م)',
        'لصف الثاني الثانوي بنين – السبت والثلاثاء – 4 (300 ج.م)'
    ],
    'الثالث الثانوي (علمي رياضة)': [
        'لصف الثانوي على رياضة – الاثنين والخميس – 5:30 (0 ج.م)'
    ],
    'الثالث الثانوي (الشعبة الأردنية - إحصاء)': [
        'لصف الثالث الثانوي ادبي احصاء – السبت – 12 (200 ج.م)'
    ]
};

// ========================================
// 3. تحديث المجموعات
// ========================================
const gradeSelect = document.getElementById('grade');
const groupSelect = document.getElementById('group');

if (gradeSelect && groupSelect) {
    gradeSelect.addEventListener('change', function () {
        const selectedGrade = this.value;
        groupSelect.innerHTML = '';

        if (selectedGrade && groupsData[selectedGrade]) {
            const defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.textContent = 'اختر المجموعة';
            groupSelect.appendChild(defaultOption);

            groupsData[selectedGrade].forEach(group => {
                const option = document.createElement('option');
                option.value = group;
                option.textContent = group;
                groupSelect.appendChild(option);
            });
            groupSelect.disabled = false;
        } else {
            const defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.textContent = 'اختر الصف أولاً';
            groupSelect.appendChild(defaultOption);
            groupSelect.disabled = true;
        }
    });

    groupSelect.disabled = true;
}

// ========================================
// 4. إرسال الحجز للواتساب
// ========================================
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');
const WHATSAPP_NUMBER = '201008827819';

if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const studentName = document.getElementById('studentName').value.trim();
        const parentPhone = document.getElementById('parentPhone').value.trim();
        const school = document.getElementById('school').value.trim() || 'غير محدد';
        const grade = document.getElementById('grade').value;
        const group = document.getElementById('group').value;

        if (!studentName || !parentPhone || !grade || !group) {
            showMessage('من فضلك املأ جميع الحقول المطلوبة', 'error');
            return;
        }

        const message = `
📚 *حجز جديد - أكاديمية أحمد حاتم للرياضيات*

👤 *اسم الطالب:* ${studentName}
📱 *هاتف ولي الأمر:* ${parentPhone}
🏫 *المدرسة:* ${school}
📖 *الصف الدراسي:* ${grade}
👥 *المجموعة:* ${group}

🕒 تم الإرسال: ${new Date().toLocaleString('ar-EG')}
        `.trim();

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
        showMessage('✅ تم إرسال الحجز بنجاح! سيتم تحويلك إلى واتساب.', 'success');

        setTimeout(() => {
            bookingForm.reset();
            if (groupSelect) {
                groupSelect.innerHTML = '<option value="">اختر الصف أولاً</option>';
                groupSelect.disabled = true;
            }
            formMessage.style.display = 'none';
        }, 5000);
    });
}

// ========================================
// 5. دالة عرض الرسائل
// ========================================
function showMessage(text, type) {
    if (formMessage) {
        formMessage.textContent = text;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
    }
}