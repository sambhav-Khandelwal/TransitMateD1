document.addEventListener('DOMContentLoaded', () => {
  const TM = window.TransitMate;
  TM.initStorage();

  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  const isEdit = params.get('edit') === '1';
  const existingUser = TM.getCurrentUser();
  let step = 1;
  let selectedGender = 'male';
  let selectedPreference = 'anyone';
  let uploadedPhoto = '';

  const stepEls = [...document.querySelectorAll('.signup-step')];
  const progressBar = document.getElementById('progress-bar');
  const modeLabel = document.getElementById('signup-mode-label');
  const fullName = document.getElementById('full-name');
  const phoneNumber = document.getElementById('phone-number');
  const age = document.getElementById('age');
  const photoInput = document.getElementById('profile-photo');
  const photoPreview = document.getElementById('photo-preview');
  const bio = document.getElementById('bio');
  const bioCounter = document.getElementById('bio-counter');
  const emergencyName = document.getElementById('emergency-name');
  const emergencyPhone = document.getElementById('emergency-phone');
  const verificationStatus = document.getElementById('verification-status');

  if (mode === 'signin') {
    modeLabel.textContent = 'Sign in locally';
  }
  if (isEdit) {
    modeLabel.textContent = 'Edit profile';
  }

  function setSelected(selector, value, attribute) {
    document.querySelectorAll(selector).forEach((node) => {
      node.classList.toggle('selected', node.getAttribute(attribute) === value);
    });
  }

  function updateStep() {
    stepEls.forEach((el) => el.classList.toggle('tm-hidden', Number(el.dataset.step) !== step));
    progressBar.style.width = `${step * 33.33}%`;
  }

  function fillFromUser(user) {
    if (!user) return;
    fullName.value = user.name || '';
    phoneNumber.value = user.phone || '';
    age.value = user.age || '';
    selectedGender = user.gender || 'male';
    selectedPreference = user.matching_preference || 'anyone';
    uploadedPhoto = user.photo || '';
    if (uploadedPhoto) photoPreview.src = uploadedPhoto;
    bio.value = user.bio || '';
    emergencyName.value = user.emergency_contact_name || '';
    emergencyPhone.value = user.emergency_contact_phone || '';
    setSelected('[data-gender]', selectedGender, 'data-gender');
    setSelected('[data-preference]', selectedPreference, 'data-preference');
    updateBioCounter();
  }

  function updateBioCounter() {
    bioCounter.textContent = `${bio.value.length} / 200`;
  }

  function validateStep1() {
    if (!fullName.value.trim()) return TM.showToast('Please enter your full name.', 'error');
    if (!/^\d{10}$/.test(phoneNumber.value.trim())) return TM.showToast('Please enter a valid 10-digit phone number.', 'error');
    if (!age.value || Number(age.value) < 18) return TM.showToast('You must be at least 18 to use this demo.', 'error');
    step = 2;
    updateStep();
  }

  function validateStep2() {
    if (!bio.value.trim()) return TM.showToast('Please add a short bio.', 'error');
    if (!emergencyName.value.trim() || !/^\d{10}$/.test(emergencyPhone.value.trim())) {
      return TM.showToast('Add a valid emergency contact name and phone.', 'error');
    }
    step = 3;
    updateStep();
  }

  function buildUser(verifiedFlag) {
    const fallbackAvatar = `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 12) + 1}`;
    return {
      id: existingUser?.id || TM.uid('current_user'),
      name: fullName.value.trim(),
      phone: phoneNumber.value.trim(),
      gender: selectedGender,
      age: Number(age.value),
      photo: uploadedPhoto || existingUser?.photo || fallbackAvatar,
      bio: bio.value.trim(),
      is_verified: !!verifiedFlag,
      rating: existingUser?.rating || 5.0,
      rating_count: existingUser?.rating_count || 1,
      matching_preference: selectedPreference,
      tags: existingUser?.tags || ['Friendly', 'Safe'],
      emergency_contact_name: emergencyName.value.trim(),
      emergency_contact_phone: emergencyPhone.value.trim()
    };
  }

  function completeOnboarding(verifiedFlag) {
    const user = buildUser(verifiedFlag);
    TM.setCurrentUser(user);
    TM.showToast(isEdit ? 'Profile updated successfully.' : 'Welcome aboard!', 'success');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 700);
  }

  document.querySelectorAll('[data-gender]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedGender = btn.dataset.gender;
      setSelected('[data-gender]', selectedGender, 'data-gender');
    });
  });

  document.querySelectorAll('[data-preference]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPreference = btn.dataset.preference;
      setSelected('[data-preference]', selectedPreference, 'data-preference');
    });
  });

  photoInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      uploadedPhoto = reader.result;
      photoPreview.src = uploadedPhoto;
    };
    reader.readAsDataURL(file);
  });

  bio.addEventListener('input', updateBioCounter);
  document.getElementById('step1-continue').addEventListener('click', validateStep1);
  document.getElementById('step2-continue').addEventListener('click', validateStep2);
  document.getElementById('step2-back').addEventListener('click', () => { step = 1; updateStep(); });
  document.getElementById('step3-back').addEventListener('click', () => { step = 2; updateStep(); });

  document.getElementById('verify-btn').addEventListener('click', () => {
    TM.showLoading('Connecting to Digilocker...');
    setTimeout(() => {
      TM.hideLoading();
      verificationStatus.innerHTML = '<div class="flex items-center gap-3"><span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600 text-xl">✓</span><div><div class="font-semibold text-slate-900">Identity Verified</div><div class="text-sm text-slate-500">Your TransitMate profile now shows a verified badge.</div></div></div>';
      setTimeout(() => completeOnboarding(true), 1500);
    }, 3000);
  });

  document.getElementById('skip-verification').addEventListener('click', () => completeOnboarding(false));

  fillFromUser(isEdit ? existingUser : TM.getCurrentUser());
  setSelected('[data-gender]', selectedGender, 'data-gender');
  setSelected('[data-preference]', selectedPreference, 'data-preference');
  updateBioCounter();
  updateStep();
});
