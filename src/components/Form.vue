<template>
    <div class="container mt-5">
        <div class="row">
            <div class="col-md-8 offset-md-2">
                <h1 class="text-center">User Information Form</h1>
                <form @submit.prevent="submitForm">
                    <div class="row mb-3">
                        <div class="col-md-6 col-sm-6">
                            <label for="username" class="form-label">Username</label>
                            <input type="text" class="form-control" id="username"
                              @blur="() => validateName(true)"
                              @input="() => validateName(false)"
                              v-model="formData.username">
                            <div v-if="errors.username" class="text-danger">{{ errors.username }}</div>
                        </div>
                        <div class="col-md-6 col-sm-6">
                            <label for="password" class="form-label">Password</label>
                            <input type="password" class="form-control" id="password"
                              @blur="() => validatePassword(true)"
                              @input="() => validatePassword(false)"
                              v-model="formData.password">
                            <div v-if="errors.password" class="text-danger">{{ errors.password }}</div>
                        </div>
                    </div>
                    <div class="row mb-3">
                        <div class="col-md-6 col-sm-6">
                            <div class="form-check">
                                <input type="checkbox" class="form-check-input" id="isAustralian"
                                    @change="validateAustralian"
                                    v-model="formData.isAustralian">
                                <label class="form-check-label" for="isAustralian">Australian
                                 Resident?</label>
                                <div v-if="errors.isAustralian" class="text-danger">
                                    {{ errors.isAustralian }}
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 col-sm-6">
                            <label for="gender" class="form-label">Gender</label>
                            <select class="form-select" id="gender"
                                @change="validateGender"
                                v-model="formData.gender">
                                <option value="" disabled>Please select a gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                            <div v-if="errors.gender" class="text-danger">{{ errors.gender }}</div>
                        </div>
                    </div>
                    <div class="mb-3">
                        <label for="reason" class="form-label">Reason for joining</label>
                        <textarea class="form-control" id="reason" rows="3"
                            @blur="() => validateReason(true)"
                            @input="() => validateReason(false)"
                            v-model="formData.reason"></textarea>
                        <div v-if="errors.reason" class="text-danger">{{ errors.reason }}</div>
                    </div>
                    <div class="text-center">
                        <button type="submit" class="btn btn-primary">Submit</button>
                        <button type="button" class="btn btn-secondary"
                            @click="clearForm">Clear</button>
                    </div>
                </form>
            </div>
        </div>
        <div class="row mt-5" v-if="submittedCards.length">
            <div class="col-12">
                <DataTable :value="submittedCards" tableStyle="min-width: 50rem">
                    <Column field="username" header="Username"></Column>
                    <Column field="password" header="Password"></Column>
                    <Column field="isAustralian" header="Australian Resident">
                        <template #body="slotProps">
                            {{ slotProps.data.isAustralian ? 'Yes' : 'No' }}
                        </template>
                    </Column>
                    <Column field="gender" header="Gender"></Column>
                    <Column field="reason" header="Reason for joining"></Column>
                </DataTable>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';

const getInitialFormData = () => ({
    username: '',
    password: '',
    isAustralian: false,
    reason: '',
    gender: ''
});

const formData = ref(getInitialFormData());

const submittedCards = ref([]);

const submitForm = () => {
  validateName(true);
  validatePassword(true);
  validateAustralian();
  validateReason(true);
  validateGender();

  if (Object.values(errors.value).every((error) => error === null)) {
    submittedCards.value.push({ ...formData.value});
    clearForm();
  }
};

const clearForm = () => {
    formData.value = getInitialFormData();
    Object.keys(errors.value).forEach((field) => {
      errors.value[field] = null;
    });
};

const errors = ref({
    username: null,
    password: null,
    isAustralian: null,
    reason: null,
    gender: null
  });

const validateName = (blur) => {
    if (formData.value.username.length < 3) {
      if (blur) errors.value.username = 'Name must be at least 3 characters';
    } else {
      errors.value.username = null;
    }
}

const validatePassword = (blur) => {
  const password = formData.value.password;
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  if (password.length < minLength) {
    if (blur) errors.value.password = `Password must be at least ${minLength} characters long.`;
  } else if (!hasUpperCase) {
    if (blur) errors.value.password = 'Password must contain at least one uppercase letter.';
  } else if (!hasLowerCase) {
    if (blur) errors.value.password = 'Password must contain at least one lowercase letter.';
  } else if (!hasNumber) {
    if (blur) errors.value.password = 'Password must contain at least one number';
  } else if (!hasSpecialChar) {
    if (blur) errors.value.password = 'Password must contain at least one special character.';
  } else {
    errors.value.password = null;
  }
}

const validateAustralian = () => {
  errors.value.isAustralian = formData.value.isAustralian
    ? null
    : 'You must be an Australian resident to register.';
};

const validateReason = (blur) => {
  if (formData.value.reason.trim().length < 10) {
    if (blur) errors.value.reason = 'Reason must be at least 10 characters long.';
  } else {
    errors.value.reason = null;
  }
};

const validateGender = () => {
  errors.value.gender = formData.value.gender
    ? null
    : 'Please select a gender.';
};
</script>

<style scoped></style>
