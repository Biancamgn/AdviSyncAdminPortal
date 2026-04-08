// Mock Data for Admin Portal
// All data is hardcoded with realistic sample values

const mockData = {
    // Current logged-in admin user
    currentUser: {
        id: 'admin-001',
        email: 'admin@dlsu.edu.ph',
        school_id: 'A001',
        first_name: 'Dr. Maria',
        last_name: 'Santos',
        role: 'admin',
        status: 'active',
        program: null,
        gender: 'Female',
        phone: '09171234567',
        date_of_birth: '1975-03-15'
    },

    // All student profiles
    students: [
        { id: 'student-001', school_id: '221234567', email: '221234567@dlsu.edu.ph', first_name: 'Juan', last_name: 'Dela Cruz', role: 'student', program: 'BSCpE', year_level: 4, adviser_id: 'prof-001', is_cleared: false, failed_units: 0, status: 'active', gender: 'Male', phone: '09171111111', date_of_birth: '2002-05-10' },
        { id: 'student-002', school_id: '221234568', email: '221234568@dlsu.edu.ph', first_name: 'Maria', last_name: 'Garcia', role: 'student', program: 'BSCpE', year_level: 3, adviser_id: 'prof-001', is_cleared: true, failed_units: 0, status: 'active', gender: 'Female', phone: '09171111112', date_of_birth: '2003-07-22' },
        { id: 'student-003', school_id: '221234569', email: '221234569@dlsu.edu.ph', first_name: 'Carlos', last_name: 'Reyes', role: 'student', program: 'BSECE', year_level: 2, adviser_id: 'prof-002', is_cleared: false, failed_units: 3, status: 'active', gender: 'Male', phone: '09171111113', date_of_birth: '2004-01-15' },
        { id: 'student-004', school_id: '221234570', email: '221234570@dlsu.edu.ph', first_name: 'Rosa', last_name: 'Fernandez', role: 'student', program: 'BSCpE', year_level: 1, adviser_id: 'prof-003', is_cleared: false, failed_units: 0, status: 'active', gender: 'Female', phone: '09171111114', date_of_birth: '2005-09-08' },
        { id: 'student-005', school_id: '221234571', email: '221234571@dlsu.edu.ph', first_name: 'Ramon', last_name: 'Torres', role: 'student', program: 'BSECE', year_level: 4, adviser_id: 'prof-002', is_cleared: false, failed_units: 6, status: 'active', gender: 'Male', phone: '09171111115', date_of_birth: '2001-11-30' },
        { id: 'student-006', school_id: '221234572', email: '221234572@dlsu.edu.ph', first_name: 'Ana', last_name: 'Morales', role: 'student', program: 'BSCpE', year_level: 2, adviser_id: 'prof-001', is_cleared: false, failed_units: 0, status: 'active', gender: 'Female', phone: '09171111116', date_of_birth: '2004-04-12' },
        { id: 'student-007', school_id: '221234573', email: '221234573@dlsu.edu.ph', first_name: 'Luis', last_name: 'Gonzales', role: 'student', program: 'BSECE', year_level: 3, adviser_id: 'prof-002', is_cleared: false, failed_units: 9, status: 'active', gender: 'Male', phone: '09171111117', date_of_birth: '2003-08-25' },
        { id: 'student-008', school_id: '221234574', email: '221234574@dlsu.edu.ph', first_name: 'Sofia', last_name: 'Villanueva', role: 'student', program: 'BSCpE', year_level: 3, adviser_id: 'prof-003', is_cleared: false, failed_units: 0, status: 'active', gender: 'Female', phone: '09171111118', date_of_birth: '2003-02-14' },
    ],

    // All adviser/professor profiles
    advisers: [
        { id: 'prof-001', school_id: 'P001', email: 'prof.santos@dlsu.edu.ph', first_name: 'Dr. Antonio', last_name: 'Santos', role: 'adviser', department: 'CENG', max_advisees: 50, status: 'active', gender: 'Male', phone: '09181234567', date_of_birth: '1968-06-20' },
        { id: 'prof-002', school_id: 'P002', email: 'prof.cruz@dlsu.edu.ph', first_name: 'Engr. Rosa', last_name: 'Cruz', role: 'adviser', department: 'CENG', max_advisees: 50, status: 'active', gender: 'Female', phone: '09181234568', date_of_birth: '1972-03-10' },
        { id: 'prof-003', school_id: 'P003', email: 'prof.fernandez@dlsu.edu.ph', first_name: 'Assoc. Prof. Miguel', last_name: 'Fernandez', role: 'adviser', department: 'CENG', max_advisees: 50, status: 'active', gender: 'Male', phone: '09181234569', date_of_birth: '1970-11-05' },
    ],

    // Academic terms
    terms: [
        { id: 'term-001', term_name: 'First Semester', academic_year: '2024-2025', is_active: true, deadline_date: '2024-09-15' },
        { id: 'term-002', term_name: 'Second Semester', academic_year: '2024-2025', is_active: false, deadline_date: '2025-01-30' },
        { id: 'term-003', term_name: 'Summer Semester', academic_year: '2024-2025', is_active: false, deadline_date: '2025-05-15' },
    ],

    // Course catalog
    courses: [
        { id: 'course-001', code: 'CENG150', title: 'Programming I', units: 3, term: '1', program_code: 'BSCpE', year_level: 1, prerequisite: null },
        { id: 'course-002', code: 'CENG151', title: 'Discrete Mathematics', units: 3, term: '1', program_code: 'BSCpE', year_level: 1, prerequisite: null },
        { id: 'course-003', code: 'CENG250', title: 'Programming II', units: 3, term: '2', program_code: 'BSCpE', year_level: 2, prerequisite: 'CENG150' },
        { id: 'course-004', code: 'CENG251', title: 'Data Structures', units: 3, term: '2', program_code: 'BSCpE', year_level: 2, prerequisite: 'CENG150' },
        { id: 'course-005', code: 'CENG350', title: 'Algorithms', units: 3, term: '1', program_code: 'BSCpE', year_level: 3, prerequisite: 'CENG251' },
        { id: 'course-006', code: 'CENG351', title: 'Operating Systems', units: 3, term: '1', program_code: 'BSCpE', year_level: 3, prerequisite: 'CENG250' },
        { id: 'course-007', code: 'CENG450', title: 'Capstone Project', units: 6, term: '1', program_code: 'BSCpE', year_level: 4, prerequisite: 'CENG351' },
        { id: 'course-008', code: 'EEEE150', title: 'Circuit Analysis I', units: 3, term: '1', program_code: 'BSECE', year_level: 1, prerequisite: null },
        { id: 'course-009', code: 'EEEE151', title: 'Digital Electronics', units: 3, term: '1', program_code: 'BSECE', year_level: 1, prerequisite: null },
        { id: 'course-010', code: 'EEEE250', title: 'Circuit Analysis II', units: 3, term: '2', program_code: 'BSECE', year_level: 2, prerequisite: 'EEEE150' },
    ],

    // Academic records for students
    academicRecords: [
        { id: 'rec-001', student_id: 'student-001', term_id: 'term-001', course_id: 'course-007', status: 'enrolled', grade: null },
        { id: 'rec-002', student_id: 'student-003', term_id: 'term-001', course_id: 'course-003', status: 'completed', grade: '4.0' },
        { id: 'rec-003', student_id: 'student-003', term_id: 'term-001', course_id: 'course-004', status: 'failed', grade: '0.0' },
        { id: 'rec-004', student_id: 'student-005', term_id: 'term-002', course_id: 'course-001', status: 'failed', grade: '0.0' },
        { id: 'rec-005', student_id: 'student-007', term_id: 'term-001', course_id: 'course-005', status: 'failed', grade: '0.0' },
    ],

    // Advising forms
    advisingForms: [
        { id: 'form-001', student_id: 'student-001', adviser_id: 'prof-001', term_id: 'term-001', status: 'pending', submitted_at: '2024-09-01', meeting_preference: 'In-person', notes: 'Need to discuss failed courses', adviser_remarks: null },
        { id: 'form-002', student_id: 'student-002', adviser_id: 'prof-001', term_id: 'term-001', status: 'approved', submitted_at: '2024-08-25', meeting_preference: 'Online', notes: 'On track for graduation', adviser_remarks: 'Approved. Continue current pace.' },
        { id: 'form-003', student_id: 'student-003', adviser_id: 'prof-002', term_id: 'term-001', status: 'for_revision', submitted_at: '2024-09-02', meeting_preference: 'In-person', notes: 'Failed in CENG251', adviser_remarks: 'Please revise study plan with dropped course.' },
    ],

    // Adviser workload
    adviserWorkload: [
        { adviser_id: 'prof-001', total_advisees: 25, current_pending_forms: 8, is_overloaded: false },
        { adviser_id: 'prof-002', total_advisees: 22, current_pending_forms: 5, is_overloaded: false },
        { adviser_id: 'prof-003', total_advisees: 19, current_pending_forms: 3, is_overloaded: false },
    ],

    // Dashboard statistics
    dashboardStats: {
        total_students: 8,
        total_cleared: 1,
        not_cleared: 7,
        at_risk: 3,
        student_distribution: {
            'BSCpE': 5,
            'BSECE': 3
        },
        year_distribution: {
            1: 1,
            2: 2,
            3: 3,
            4: 2
        },
        average_adviser_workload: 22
    },

    // Clearance log
    clearanceLog: [
        { id: 'clear-001', student_id: 'student-002', cleared_by: 'admin-001', cleared_date: '2024-08-20', reason: 'All requirements met' },
    ],

    // Utility functions
    getStudentById(id) {
        return this.students.find(s => s.id === id);
    },

    getAdviserById(id) {
        return this.advisers.find(a => a.id === id);
    },

    getTermById(id) {
        return this.terms.find(t => t.id === id);
    },

    getActiveTerm() {
        return this.terms.find(t => t.is_active);
    },

    getStudentsByProgram(program) {
        return this.students.filter(s => s.program === program);
    },

    getStudentsByAdviser(adviser_id) {
        return this.students.filter(s => s.adviser_id === adviser_id);
    },

    getAdvisingFormsByStudent(student_id) {
        return this.advisingForms.filter(f => f.student_id === student_id);
    },

    getAdvisingFormsByStatus(status) {
        return this.advisingForms.filter(f => f.status === status);
    },

    getAcademicRecordsByStudent(student_id) {
        return this.academicRecords.filter(r => r.student_id === student_id);
    },

    getCourseById(id) {
        return this.courses.find(c => c.id === id);
    },

    getCoursesByProgram(program) {
        return this.courses.filter(c => c.program_code === program);
    },

    getStudentClearedStatus(student_id) {
        const student = this.getStudentById(student_id);
        return student?.is_cleared || false;
    },

    getNotifications() {
        return [
            { id: 'notif-001', user_id: 'admin-001', title: 'New Advising Forms', message: '3 new advising forms submitted', type: 'form_submission', is_read: false, created_at: '2024-09-10T10:30:00' },
            { id: 'notif-002', user_id: 'admin-001', title: 'Overdue Forms', message: '2 students have overdue advising forms', type: 'deadline', is_read: false, created_at: '2024-09-10T09:15:00' },
        ];
    }
};
