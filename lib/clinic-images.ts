import type { StaticImageData } from 'next/image';
import heroExactMatch from '@/src/assets/images/hero_exact_match_1798229688266.jpg';
import heroSmileCinematic from '@/src/assets/images/hero_smile_cinematic_1798220273891.jpg';
import clinicInteriorCinematic from '@/src/assets/images/clinic_interior_cinematic_1798220274395.jpg';
import resultsSmileCinematic from '@/src/assets/images/results_smile_cinematic_1798220274664.jpg';
import caseWhiteningSmile from '@/src/assets/images/case_whitening_smile_1798244773582.jpg';
import caseAlignersSmile from '@/src/assets/images/case_aligners_smile_1798244774112.jpg';
import caseVeneersSmile from '@/src/assets/images/case_veneers_smile_1798244775089.jpg';
import caseImplantSmile from '@/src/assets/images/case_implant_smile_1798244775805.jpg';
import galleryReception from '@/src/assets/images/gallery_reception_1798244775786.jpg';
import galleryDigitalLab from '@/src/assets/images/gallery_digital_lab_1798244775833.jpg';
import serviceWhiteningCinematic from '@/src/assets/images/service_whitening_cinematic_1798220274588.jpg';
import serviceAlignersCinematic from '@/src/assets/images/service_aligners_cinematic_1798220276947.jpg';
import serviceImplantsCinematic from '@/src/assets/images/service_implants_cinematic_1798220276323.jpg';
import doctorLayla from '@/src/assets/images/doctor_layla_1798227345176.jpg';
import doctorAhmed from '@/src/assets/images/doctor_ahmed_1798227342919.jpg';
import doctorSara from '@/src/assets/images/doctor_sara_1798227344755.jpg';
import doctorKarim from '@/src/assets/images/doctor_karim_1798227347099.jpg';
import type { ServiceItem } from './clinic-data';

export const CLINIC_IMAGES = {
  heroDesktop: heroExactMatch,
  heroMobile: heroExactMatch,
  patientSarah: heroSmileCinematic,
  clinicInterior: clinicInteriorCinematic,
  galleryReception,
  galleryDigitalLab,
  resultsSmile: resultsSmileCinematic,
  caseWhiteningSmile,
  caseAlignersSmile,
  caseVeneersSmile,
  caseImplantSmile,
  whitening: serviceWhiteningCinematic,
  aligners: serviceAlignersCinematic,
  implants: serviceImplantsCinematic,
  doctorLayla,
  doctorAhmed,
  doctorSara,
  doctorKarim,
} as const;

export const RESULT_CASE_IMAGES: Record<string, StaticImageData> = {
  'case-1': resultsSmileCinematic,
  'case-2': caseWhiteningSmile,
  'case-3': caseAlignersSmile,
  'case-4': caseVeneersSmile,
  'case-5': caseImplantSmile,
};

export function getResultCaseImage(caseId: string): StaticImageData {
  return RESULT_CASE_IMAGES[caseId] || resultsSmileCinematic;
}

export const GALLERY_MEDIA: { id: string; src: StaticImageData }[] = [
  { id: 'gal-reception', src: galleryReception },
  { id: 'gal-suite', src: clinicInteriorCinematic },
  { id: 'gal-digital', src: galleryDigitalLab },
  { id: 'gal-whitening', src: serviceWhiteningCinematic },
  { id: 'gal-aligners', src: serviceAlignersCinematic },
  { id: 'gal-implants', src: serviceImplantsCinematic },
];

export function getSpecialistImage(doctorId: string): StaticImageData {
  switch (doctorId) {
    case 'layla-hassan':
      return CLINIC_IMAGES.doctorLayla;
    case 'ahmed-maher':
      return CLINIC_IMAGES.doctorAhmed;
    case 'sara-nabil':
      return CLINIC_IMAGES.doctorSara;
    case 'karim-tarek':
      return CLINIC_IMAGES.doctorKarim;
    default:
      return CLINIC_IMAGES.doctorLayla;
  }
}

export function getPricingImage(planId: string): StaticImageData {
  switch (planId) {
    case 'price-general':
      return CLINIC_IMAGES.clinicInterior;
    case 'price-whitening':
      return CLINIC_IMAGES.whitening;
    case 'price-ortho':
      return CLINIC_IMAGES.aligners;
    case 'price-implants':
      return CLINIC_IMAGES.implants;
    case 'price-veneers':
      return CLINIC_IMAGES.caseVeneersSmile;
    default:
      return CLINIC_IMAGES.clinicInterior;
  }
}

export function getServiceImage(icon: ServiceItem['icon']): StaticImageData {
  switch (icon) {
    case 'general':
      return CLINIC_IMAGES.clinicInterior;
    case 'whitening':
      return CLINIC_IMAGES.whitening;
    case 'orthodontics':
      return CLINIC_IMAGES.aligners;
    case 'implants':
      return CLINIC_IMAGES.implants;
    case 'cosmetic':
      return CLINIC_IMAGES.caseVeneersSmile;
    case 'pediatric':
      return CLINIC_IMAGES.patientSarah;
    default:
      return CLINIC_IMAGES.clinicInterior;
  }
}
