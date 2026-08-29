import React, { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Clock, Users, MapPin, Star, Globe, Camera, Sun, Heart, Flag, Map as MapIcon, Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { HiMap, HiUserCircle, HiGlobeAlt, HiShieldCheck, HiPhone, HiTrophy, HiPresentationChartLine } from 'react-icons/hi2'
import { GiEarthAfricaEurope } from 'react-icons/gi'
import { IoIosBoat } from 'react-icons/io'
import { MdFamilyRestroom } from 'react-icons/md'
import Footer from '../../../components/Footer'
import SubdomainNav from '../SubdomainNav'
import TourCard from '../../../components/TourCard'
import CountryOpportunities from '../../../components/CountryOpportunities'
import { useCountryBySlug, useToursByCountry, useToursByDestinationCountry } from '../../../hooks/useConvex'
import useReveal from '../../../hooks/useReveal'
import { buildCountryTourUrl } from '../../../utils/subdomain'

const FONT = "'Inter', system-ui, sans-serif"

const getMainSiteToursCategoryUrl = (value) => {
  const baseUrl = typeof window !== 'undefined' ? window.location.hostname : ''
  const isLocal = !baseUrl || baseUrl === 'localhost' || baseUrl === '127.0.0.1' || baseUrl === '::1' || /^\d+\.\d+\.\d+\.\d+$/.test(baseUrl)

  if (isLocal) {
    return value ? `/tours/all?category=${encodeURIComponent(value)}` : '/tours/all'
  }

  const url = new URL('https://iforeveryoungtours.com/tours/all')
  if (value) url.searchParams.set('category', value)
  return url.toString()
}

const SvgAdventure = ({ size = 28, color = 'white' }) => (
  <svg width={size}
    height={size}
    fill="#fcfcfc" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 47.85 47.85" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M13.367,15.528l1.357,1.06l1.535-1.965h9.712l1.409,2.714l1.527-0.794l-1.204-2.32l3.346-3.764l-1.287-1.144l-3.188,3.586 H21.67l-0.067-6.928c0.145,0.092,0.315,0.145,0.499,0.143c0.373-0.004,0.69-0.229,0.834-0.548 c0.149,0.316,0.472,0.535,0.844,0.532c0.354-0.005,0.654-0.207,0.809-0.499c0.136,0.351,0.474,0.6,0.871,0.596 c0.373-0.004,0.689-0.229,0.835-0.548c0.148,0.316,0.471,0.535,0.843,0.532c0.512-0.006,0.923-0.426,0.918-0.937 c-0.001-0.039-0.008-0.076-0.013-0.114c0.004,0,0.007,0,0.011,0c-0.022-2.243-3.171-4.644-6.932-4.606 c-3.761,0.036-6.71,2.496-6.688,4.74c0.012,0,0.022,0,0.034-0.001c0.061,0.457,0.45,0.809,0.922,0.805 c0.373-0.004,0.69-0.229,0.834-0.548c0.15,0.316,0.472,0.535,0.845,0.531c0.353-0.004,0.653-0.206,0.808-0.498 c0.134,0.351,0.474,0.599,0.871,0.595c0.373-0.003,0.689-0.227,0.834-0.547c0.149,0.316,0.472,0.534,0.844,0.531 c0.183-0.002,0.351-0.058,0.493-0.15l0.067,6.919h-5.565L13.367,15.528z"></path> <path d="M34.4,23.772l0.517,0.857c0.026-0.018,2.763-1.633,4.828-0.56c1.313,0.685,2.568,0.894,3.614,0.894 c1.596,0,2.703-0.487,2.778-0.521l-0.412-0.912c-0.024,0.014-2.63,1.157-5.52-0.347C37.647,21.854,34.53,23.694,34.4,23.772z"></path> <path d="M43.731,36.641c-1.717,1.157-4.558,0.577-4.586,0.572l-0.206,0.979c0.064,0.015,0.842,0.173,1.862,0.173 c1.077,0,2.425-0.178,3.487-0.894c1.478-0.997,2.649,0.384,2.777,0.543l0.783-0.621C47.223,36.597,45.553,35.419,43.731,36.641z"></path> <path d="M39.334,41.753l0.5,0.864c2.296-1.325,3.346-0.16,3.386-0.114l0.772-0.636C43.93,41.792,42.399,39.985,39.334,41.753z"></path> <path d="M41.701,32.783l-0.215,0.978c0.246,0.054,0.464,0.077,0.66,0.077c0.587,0,0.978-0.202,1.306-0.373 c0.525-0.272,0.939-0.488,2.399,0.242l0.447-0.896c-1.773-0.886-2.519-0.643-3.308-0.235 C42.606,32.776,42.326,32.922,41.701,32.783z"></path> <path d="M46.078,25.728c0.056-1.991-3.498,4.366-3.498,4.366h4.879C47.459,30.094,46.025,27.719,46.078,25.728z"></path> <path d="M39.933,29.806c-0.492-2.425-2.271-3.919-4.654-3.919c-0.026,0-0.055,0-0.082,0l0.059,4 c0.358-0.011,0.611-0.008,0.758,0.713c0.512,2.526-2.088,8.81-7.693,11.085c-6.863,2.762-11.919,1.575-14.953,0.094 c-2.693-1.314-4.45-3.17-5.442-4.875l2.696-0.297c0,0-5.419-7.061-5.654-8.725C4.732,26.219,0.698,37.7,0.698,37.7l2.997-0.33 c1.34,3.261,4.211,6.193,7.916,8.004c2.666,1.302,5.621,1.952,8.714,1.952c3.076,0,6.29-0.645,9.493-1.933 C36.725,42.589,40.927,34.711,39.933,29.806z"></path> <path d="M2.786,5.607c-1.881,1.297-1.783,4.331-1.173,4.677c0.535,0.302,3.032-0.704,4.148-1.972l0.656,1.37L5.921,9.84 l0.796,1.665l-0.418,0.134l0.926,1.938l-0.401,0.128l1.018,2.128l-0.308,0.098l1.104,2.31l-0.58,0.185l1.282,2.685l-0.259,0.083 l0.99,2.072c-0.729,1.585-1.148,3.342-1.148,5.198c0,6.893,5.607,12.5,12.5,12.5s12.5-5.607,12.5-12.5 c0-1.779-0.379-3.472-1.054-5.005l1.149-1.522l-0.559-0.285l1.244-1.65l-0.381-0.192l1.071-1.42l-0.369-0.188l0.987-1.311 l-0.263-0.134l0.896-1.19l-0.274-0.139l0.772-1.026l-0.132-0.065l0.181-0.238c0.264,1.156,1.066,2.098,1.482,2.137 c0.551,0.049,1.747-2.024,0.855-3.46c0.774,0.674,1.829,1.459,2.043,0.959c0.188-0.433-0.102-1.582-0.714-2.312 c0.693-0.303,1.074-0.684,0.525-1.131c-0.607-0.498-1.354-0.257-2.021,0.197c0.349-0.734,0.419-1.559-0.355-2.223 c-0.654-0.563-0.993-0.219-1.155,0.462c-0.896-0.363-2.008-0.461-2.364-0.396c-0.556,0.098-0.288,0.877,0.817,1.784 c-1.59-0.294-3.09,1.207-2.965,1.67c0.109,0.404,1.856,1.137,3.054,1.071l-0.374,0.976l-0.326-0.165l-0.457,1.185l-0.273-0.139 l-0.53,1.377l-0.265-0.135l-0.583,1.516l-0.201-0.103l-0.634,1.644l-0.382-0.194l-0.734,1.909l-0.172-0.086l-0.102,0.263 c-1.202-1.575-2.766-2.86-4.569-3.723c-0.023-0.026-0.043-0.048-0.052-0.055l-0.021,0.021c-1.61-0.757-3.406-1.183-5.3-1.183 c-0.278,0-0.553,0.013-0.826,0.03l-0.001-0.001v0.001c-3.369,0.222-6.369,1.789-8.488,4.161l-0.496-2.862l-0.579,0.186 l-0.438-2.522l-0.563,0.179l-0.402-2.324l-0.4,0.128l-0.366-2.115l-0.418,0.134L8.128,9.14L7.93,9.204L7.856,8.781 c1.479,0.914,3.267,1.068,3.716,0.689c0.598-0.504-0.403-3.815-2.795-4.384c1.475-0.091,3.345-0.349,3.029-1.075 c-0.272-0.629-1.768-1.509-3.141-1.639c0.367-1.003,0.342-1.773-0.672-1.68C6.869,0.794,6.385,1.792,6.204,2.923 C5.773,1.824,4.977,0.916,3.51,1.015C2.27,1.098,2.297,1.788,2.854,2.646c-1.271,0.53-2.469,1.546-2.755,1.968 C-0.347,5.267,0.738,5.794,2.786,5.607z M36.765,12.807l-0.071,0.184l-0.269-0.138C36.544,12.846,36.657,12.834,36.765,12.807z M9.958,28.733c0.369-0.226,1.351-0.758,2.997-1.269c-0.012,0.332-0.024,0.662-0.024,1.012c0,0.551,0.019,1.073,0.048,1.58 c-1.557-0.467-2.546-0.959-3.019-1.229C9.958,28.795,9.958,28.764,9.958,28.733z M10.062,30.045 c0.662,0.327,1.65,0.736,3.001,1.113c0.141,1.379,0.383,2.571,0.673,3.601c-1.589-0.632-2.47-1.289-2.733-1.507 C10.541,32.251,10.218,31.175,10.062,30.045z M12.126,35.173c0.545,0.277,1.214,0.566,2.013,0.839 c0.283,0.778,0.583,1.429,0.869,1.959C13.891,37.214,12.917,36.265,12.126,35.173z M17.969,25.45 c-1.504,0.146-2.807,0.372-3.903,0.636c0.146-1.604,0.43-2.953,0.765-4.063c1.027-0.318,2.275-0.593,3.751-0.753 C18.319,22.449,18.095,23.831,17.969,25.45z M18.685,35.937c-1.466-0.16-2.713-0.434-3.744-0.751 c-0.339-1.028-0.633-2.279-0.81-3.758c1.104,0.253,2.397,0.469,3.896,0.604C18.177,33.559,18.413,34.853,18.685,35.937z M17.908,26.489c-0.029,0.618-0.052,1.256-0.052,1.935c0,0.916,0.032,1.769,0.086,2.567c-1.521-0.148-2.828-0.381-3.914-0.647 c-0.043-0.593-0.073-1.207-0.073-1.867c0-0.45,0.012-0.884,0.031-1.303C15.069,26.896,16.372,26.65,17.908,26.489z M16.934,39.021 c-0.202-0.23-0.879-1.075-1.539-2.63c1.025,0.268,2.22,0.484,3.585,0.608c0.42,1.366,0.871,2.303,1.193,2.866 C19.035,39.742,17.946,39.453,16.934,39.021z M21.606,26.3c0.733,0,1.413,0.024,2.068,0.062c0.042,0.704,0.071,1.437,0.071,2.225 c0,0.896-0.034,1.724-0.088,2.505c-0.698,0.042-1.427,0.07-2.215,0.07c-0.877,0-1.69-0.033-2.463-0.085 c-0.061-0.821-0.097-1.7-0.097-2.653c0-0.714,0.024-1.381,0.06-2.026C19.772,26.337,20.654,26.3,21.606,26.3z M19.01,25.364 c0.138-1.636,0.375-3.027,0.65-4.187c0.548-0.035,1.112-0.06,1.718-0.06c0.54,0,1.052,0.019,1.547,0.047 c0.282,1.145,0.526,2.53,0.673,4.159c-0.631-0.031-1.292-0.052-1.992-0.052C20.681,25.274,19.823,25.31,19.01,25.364z M23.569,32.13c-0.158,1.554-0.404,2.855-0.685,3.924c-0.444,0.021-0.906,0.036-1.389,0.036c-0.603,0-1.167-0.025-1.714-0.062 c-0.286-1.062-0.542-2.359-0.707-3.919c0.747,0.046,1.527,0.078,2.368,0.078C22.192,32.189,22.898,32.167,23.569,32.13z M21.368,39.841c-0.156-0.222-0.72-1.096-1.273-2.76c0.449,0.021,0.916,0.033,1.4,0.033c0.376,0,0.732-0.013,1.088-0.025 C22.104,38.575,21.609,39.464,21.368,39.841z M26.051,38.959c-1.093,0.482-2.273,0.803-3.513,0.922 c0.326-0.598,0.757-1.53,1.153-2.858c1.46-0.115,2.731-0.335,3.81-0.614C26.863,37.943,26.218,38.762,26.051,38.959z M23.974,35.974c0.267-1.091,0.497-2.391,0.64-3.917c1.617-0.137,2.987-0.371,4.133-0.646c-0.18,1.505-0.474,2.769-0.81,3.805 C26.859,35.543,25.547,35.824,23.974,35.974z M24.706,26.433c1.663,0.146,3.057,0.394,4.19,0.682 c0.02,0.401,0.03,0.813,0.03,1.244c0,0.693-0.032,1.338-0.077,1.958c-1.123,0.291-2.502,0.546-4.154,0.697 c0.048-0.759,0.075-1.565,0.075-2.428C24.771,27.826,24.744,27.118,24.706,26.433z M24.639,25.393 c-0.135-1.607-0.364-2.981-0.633-4.146c1.631,0.164,2.987,0.47,4.098,0.819c0.317,1.087,0.583,2.4,0.72,3.965 C27.662,25.757,26.276,25.525,24.639,25.393z M27.951,37.892c0.265-0.508,0.54-1.124,0.805-1.862 c0.758-0.259,1.401-0.534,1.929-0.802C29.929,36.26,29.005,37.161,27.951,37.892z M31.834,33.283 c-0.286,0.241-1.146,0.891-2.689,1.507c0.289-1.042,0.533-2.253,0.675-3.664c1.409-0.417,2.385-0.874,2.984-1.208 C32.653,31.105,32.32,32.237,31.834,33.283z M29.902,30.013c0.03-0.53,0.051-1.076,0.051-1.654c0-0.329-0.013-0.639-0.021-0.952 c1.591,0.496,2.533,1.021,2.925,1.271C32.626,28.839,31.689,29.44,29.902,30.013z M32.005,24.022 c0.455,1.08,0.747,2.245,0.85,3.462c-0.623-0.337-1.599-0.776-2.982-1.178c-0.105-1.461-0.315-2.73-0.587-3.815 C31.046,23.202,31.906,23.935,32.005,24.022z M30.926,22.047l-0.021,0.05c-0.533-0.277-1.184-0.57-1.973-0.845 c-0.278-0.856-0.582-1.566-0.875-2.144C29.182,19.908,30.152,20.904,30.926,22.047z M26.166,18.017 c0.284,0.353,0.939,1.27,1.543,2.857c-1.115-0.303-2.436-0.549-3.97-0.678c-0.406-1.457-0.854-2.495-1.19-3.153 C23.827,17.169,25.044,17.506,26.166,18.017z M21.184,16.993c0.055,0,0.108-0.003,0.163-0.004c0.25,0.421,0.787,1.444,1.293,3.134 c-0.408-0.018-0.825-0.03-1.262-0.03c-0.499,0-0.979,0.013-1.441,0.035C20.397,18.541,20.896,17.51,21.184,16.993z M16.805,17.962 c0.992-0.438,2.058-0.739,3.173-0.88c-0.337,0.689-0.757,1.722-1.137,3.128c-1.378,0.126-2.576,0.346-3.601,0.617 C15.897,19.136,16.595,18.214,16.805,17.962z M14.913,19.021c-0.301,0.58-0.617,1.305-0.911,2.186 c-0.868,0.3-1.579,0.621-2.141,0.924C12.672,20.909,13.71,19.854,14.913,19.021z M10.849,24.012l0.019,0.019 c0.016-0.016,0.879-0.82,2.767-1.581c-0.283,1.106-0.505,2.413-0.618,3.911c-1.405,0.406-2.4,0.849-3.024,1.173 C10.091,26.294,10.385,25.11,10.849,24.012z M6.072,7.901l0.122,0.256L5.783,8.29C5.895,8.16,5.994,8.031,6.072,7.901z"></path> </g> </g> </g>
  </svg>
)

const SvgAgroTours = ({ size = 28, color = 'white' }) => (
  <svg width={size}
    height={size}
    fill="#fcfcfc" version="1.1" id="Icons" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M29.9,16.5C29.7,16.2,29.4,16,29,16c-2.2,0-4.3,1-5.6,2.8L22.5,20c-1.1,1.3-2.8,2-4.5,2h-3c-0.6,0-1-0.4-1-1s0.4-1,1-1h1.9 c1.6,0,3.1-1.3,3.1-2.9c0,0,0-0.1,0-0.1c0-0.5-0.5-1-1-1h0v-5.1c3.9-0.5,7-3.9,7-7.9c0-0.6-0.4-1-1-1c-2.4,0-4.5,1.1-6,2.7V2 c0-0.6-0.4-1-1-1s-1,0.4-1,1v5.7C15.5,6.1,13.4,5,11,5c-0.6,0-1,0.4-1,1c0,4.1,3.1,7.4,7,7.9V16h-4.1c-3.6,0-6.5,1.6-8.1,4.2 l-2.7,4.2c-0.2,0.3-0.2,0.7,0,1l3,5c0.1,0.2,0.4,0.4,0.6,0.5c0.1,0,0.1,0,0.2,0c0.2,0,0.4-0.1,0.6-0.2c3.8-2.5,8.2-3.8,12.7-3.8 c3.3,0,6.3-1.8,7.9-4.7l2.7-4.8C30,17.2,30,16.8,29.9,16.5z"></path> </g></svg>
)

const SvgCityBreaks = ({ size = 28, color = 'white' }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color }}>
    <path fill="currentColor" d="M9 4L9 21L18 21L18 27L23 27L23 4L9 4zM12.859375 8L14.900391 8L14.900391 10.015625L12.859375 10.015625L12.859375 8zM16.900391 8L18.859375 8L18.859375 10.015625L16.900391 10.015625L16.900391 8zM34 8L34 46L40.039062 46L40.039062 41.992188L42 41.992188L42 46L48 46L48 8L34 8zM12.859375 11.984375L14.900391 11.984375L14.900391 14L12.859375 14L12.859375 11.984375zM16.900391 11.984375L18.859375 11.984375L18.859375 14L16.900391 14L16.900391 11.984375zM42 11.992188L44 11.992188L44 14.007812L42 14.007812L42 11.992188zM38 12.007812L40 12.007812L40 14.021484L38 14.021484L38 12.007812zM37.960938 16L40 16L40 18.015625L37.960938 18.015625L37.960938 16zM42 16L44 16L44 18.015625L42 18.015625L42 16zM37.960938 19.984375L40 19.984375L40 22L37.960938 22L37.960938 19.984375zM42 19.984375L44 19.984375L44 22L42 22L42 19.984375zM2 22.992188L2 46L8 46L8 41.992188L10 42L10 46L16 46L16 22.992188L2 22.992188zM37.960938 23.992188L40 23.992188L40 26.007812L37.960938 26.007812L37.960938 23.992188zM42 23.992188L44 23.992188L44 26.007812L42 26.007812L42 23.992188zM6 25.992188L8.0390625 25.992188L8.0390625 28.007812L6 28.007812L6 25.992188zM10 25.992188L12 25.992188L12 28.007812L10 28.007812L10 25.992188zM37.960938 27.976562L40 27.976562L40 29.992188L37.960938 29.992188L37.960938 27.976562zM42 27.976562L44 27.976562L44 29.992188L42 29.992188L42 27.976562zM18 29L18 46L24 46L24.039062 41.992188L26 41.992188L26 46L32 46L32 29L18 29zM6 29.976562L8.0390625 29.976562L8.0390625 31.992188L6 31.992188L6 29.976562zM10 29.976562L12 29.976562L12 31.992188L10 31.992188L10 29.976562zM38 31.984375L40.039062 31.984375L40.039062 34L38 34L38 31.984375zM42 31.984375L44 31.984375L44 34L42 34L42 31.984375zM22 32L24 32L24 34.015625L22 34.015625L22 32zM26.039062 32.007812L28 32.007812L28 34.021484L26.039062 34.021484L26.039062 32.007812zM6 33.992188L8.0390625 33.992188L8.0390625 36.007812L6 36.007812L6 33.992188zM10 33.992188L12 33.992188L12 36.007812L10 36.007812L10 33.992188zM37.960938 35.984375L40 35.984375L40 38L37.960938 38L37.960938 35.984375zM42 35.984375L44 35.984375L44 38L42 38L42 35.984375zM26.039062 35.992188L28 35.992188L28 38.007812L26.039062 38.007812L26.039062 35.992188zM22 36L24 36L24 38.015625L22 38.015625L22 36z"/>
  </svg>
)

const SvgCultureExchange = ({ size = 28, color = 'white' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 512 512"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    xmlSpace="preserve"
    fill="currentColor"
    stroke="currentColor"
    style={{ color }}
  >
    <g>
      <path d="M488.493,269.968c-3.929-8.774-9.925-18.908-18.041-27.775c-4.073-4.417-8.702-8.519-13.914-11.917 c-5.202-3.372-11.033-6.022-17.395-7.457c-3.456-0.773-7.623-1.606-12.252-2.438c6.413-0.298,12.524-1.834,18.168-4.162 c8.605-3.584,16.198-8.978,22.687-14.882c6.464-5.92,11.844-12.4,15.952-18.346l2.871-4.17l-3.185-3.941 c-5.934-7.262-14.07-15.29-23.88-21.651c-4.91-3.194-10.248-5.963-15.94-7.958c-5.703-1.988-11.793-3.211-18.113-3.211 c-0.637,0-1.274,0.026-1.954,0.06c-9.309,0.373-19.824,0.781-28.989,1.146c5.028-2.064,9.038-3.712,11.619-4.782 c6.035-2.48,11.331-6.074,15.897-10.269c6.854-6.319,12.129-13.989,16.172-21.787c4.038-7.789,6.862-15.713,8.667-22.712 l1.266-4.909l-4.357-2.582c-5.946-3.534-13.14-6.999-21.09-9.649c-7.938-2.633-16.61-4.451-25.486-4.468 c-6.978,0-14.104,1.13-20.925,3.95c-6.476,2.676-16.189,6.549-26.458,10.635c1.159-0.722,2.205-1.376,3.1-1.928 c5.517-3.499,10.104-7.942,13.896-12.868c5.661-7.398,9.556-15.858,12.198-24.224c2.654-8.384,4.077-16.673,4.638-23.884 l0.408-5.046l-4.718-1.784C369.452,3.185,356.706,0.009,343.418,0c-5.47,0-11.038,0.552-16.512,1.894 c-5.466,1.333-10.842,3.456-15.815,6.6c-15.336,9.675-72.597,45.833-94.358,59.558l-7.696-6.285l-91.152,58.369 c-4.846-3.228-7.764-4.926-7.865-4.986l-4.816-2.82l-38.422,43.922l15.65,11.169c-6.956,8.621-19.952,25.184-20.274,29.406 c-0.437,5.767,0.336,31.138,0,35.461c-0.322,4.315-39.798,55.364-40.677,66.89c-0.866,11.534,9.883,17.582,25.333,17.421 l-6.604,27.121l5.602,4.391c0,0,3.393,13.752-0.535,22.619c-6.757,15.187,4.149,25.711,10.124,28.693 c21.685,10.846,80.819-1.198,117.419-30.29c1.254,44.074,8.023,76.241,14.894,97.952c7.619,24.054,15.327,35.292,15.701,35.818 l6.354,9.097l5.16-9.819c4.387-8.358,7.844-18.075,10.634-28.752c3.143-11.942,5.419-25.074,7.071-38.825 c4.952,6.183,10.987,11.229,17.247,15.314c6.706,4.383,13.62,7.662,19.795,9.913l4.76,1.758l3.011-4.086 c4.166-5.64,8.426-12.715,11.697-20.648c3.269-7.942,5.588-16.768,5.61-25.932c0-4.595-0.595-9.275-1.984-13.879 c-1.766-5.894-4.094-13.013-6.497-20.139c18.771,17.362,38.158,35.275,45.731,42.266c6.642,6.141,14.571,10.056,22.7,12.426 c8.146,2.403,16.546,3.278,24.474,3.278c7.092,0,13.807-0.705,19.667-1.783l4.982-0.918l0.523-5.028 c0.357-3.475,0.556-7.229,0.556-11.178c0-8.885-1.045-18.738-4-28.276c-1.486-4.756-3.436-9.454-6.01-13.879 c-2.577-4.408-5.784-8.553-9.704-12.188c-3.767-3.482-8.396-7.662-13.275-12.07c6.54,3.431,11.908,6.251,15.284,8.035 c8.545,4.468,17.828,6.167,26.844,6.167c15.458-0.034,30.315-4.816,41.314-10.015l4.574-2.183l-0.803-5.003 c-0.807-4.969-2.34-10.66-4.421-16.588c-3.134-8.851-7.487-18.194-12.775-25.983c-1.167-1.724-2.403-3.355-3.664-4.91 c7.614-1.163,15.144-3.346,22.164-6.115c5.224-2.055,10.155-4.459,14.584-7.007c4.446-2.548,8.396-5.266,11.687-8.086l3.864-3.279 L488.493,269.968z M90.539,156.61l-3.771-2.693l21.149-24.182c3.793,2.447,9.654,6.405,16.746,11.688l-22.636,23.324 C95.449,159.879,91.163,157.034,90.539,156.61z M126.116,184.079c-2.256-1.971-4.472-3.839-6.613-5.614l22.513-23.197 c3.216,2.735,6.507,5.64,9.862,8.732c1.813,1.681,3.644,3.423,5.492,5.215l-23.074,22.144 C131.518,188.81,128.779,186.372,126.116,184.079z M162.592,220.347c-4.085-4.748-8.251-9.275-12.43-13.59l22.492-21.608 c5.619,6.32,11.102,13.072,16.252,20.232L162.592,220.347z M176.433,237.878l24.445-13.888c3.1,5.428,5.954,11.016,8.502,16.792 c-2.82-0.951-5.839-1.495-8.964-1.495c-6.978,0-13.391,2.608-18.309,6.846C180.277,243.332,178.378,240.596,176.433,237.878z M190.13,257.074c2.642-2.658,6.242-4.272,10.286-4.272c4.042,0,7.657,1.614,10.311,4.272c2.642,2.65,4.252,6.243,4.272,10.295 c-0.021,4.035-1.631,7.644-4.272,10.303c-2.654,2.642-6.268,4.272-10.311,4.272c-4.044,0-7.644-1.631-10.286-4.272 c-2.654-2.659-4.272-6.268-4.272-10.303C185.857,263.317,187.475,259.724,190.13,257.074z M221.37,410.134 c-0.638,9.241-1.513,18.356-2.684,27.095c-1.534,11.722-3.572,22.824-6.171,32.778c-1.266,4.782-2.654,9.309-4.17,13.497 c-8.358-18.407-22.237-59.44-22.25-129.064c0-18.39,0.994-38.792,3.291-61.258c3.385,1.453,7.122,2.268,11.03,2.268 c6.612,0,12.724-2.319,17.518-6.175l-0.22,5.427C217.714,294.702,227.668,381.51,221.37,410.134z M348.883,347.059 c0.293,0.229,0.586,0.484,0.846,0.73l-22.615,6.626l-11.157-10.312l22.292-6.514C341.456,340.442,345.091,343.652,348.883,347.059z M348.569,299.85l13.433,6.922l1.308,22.993c-4.328-2.276-8.851-4.655-13.454-7.067L348.569,299.85z M266.621,147.24 c-1.877-4.51-3.81-8.858-5.797-13.021l46.775-26.382c1.622-0.612,7.95-3.1,16.432-6.438l-3.593,23.97L266.621,147.24z M269.39,369.27l-8.647-2.192c1.317-2.837,2.569-5.674,3.771-8.494l1.253,0.324C266.85,361.974,268.086,365.506,269.39,369.27z M324.681,134.577l19.616,14.575c-6.141,2.523-12.389,5.072-18.542,7.576c-15.544,6.337-30.451,12.401-41.479,16.894 c-2.684,1.096-5.139,2.107-7.322,2.982c-2.026-6.922-4.242-13.565-6.613-19.926L324.681,134.577z M365.128,209.509 c-6.176,0.271-12.494,0.552-18.784,0.841h-61.912c-0.98-6.345-2.174-12.494-3.542-18.482l70.885-2.744L365.128,209.509z M363.582,188.665l15.196-0.586l13.288,20.258c-4.807,0.212-9.903,0.442-15.165,0.671L363.582,188.665z M350.408,179.042 l-42.848,1.647l51.999-18.363L350.408,179.042z M281.757,304.394l45.001,23.001c0.221,0.196,0.492,0.425,0.828,0.74 c0.467,0.407,1.045,0.925,1.724,1.503l-22.033,6.447l-27.023-24.963C280.788,308.87,281.289,306.611,281.757,304.394z M332.21,313.406c-12.21-6.413-23.783-12.503-32.319-16.996c-4.26-2.226-7.759-4.086-10.205-5.351 c-0.302-0.162-0.595-0.323-0.867-0.459l-2.276-12.962l27.64,4.527l23.931,12.325l1.295,22.696 C336.983,315.92,334.592,314.662,332.21,313.406z M287.359,258.366c0.259-8.392,0.144-16.58-0.356-24.53l70.741,15.977 l8.145,24.734C338.479,268.864,307.089,262.417,287.359,258.366z M358.869,239.679l-60.71-13.708 c13.705-0.604,30.981-1.368,48.487-2.124h12.214c0.395,0.051,1.053,0.136,2.004,0.272c2.391,0.322,6.414,0.841,11.408,1.545 L358.869,239.679z M385.233,245.624l-14.83-3.337l14.228-14.89c3.528,0.502,7.257,1.046,11.037,1.614 c1.567,0.246,3.156,0.476,4.766,0.722L385.233,245.624z M392.075,280c-2.204-0.467-4.51-0.952-6.871-1.452 c-2.548-0.526-5.181-1.062-7.866-1.64l-8.073-24.496l14.83,3.347L392.075,280z M390.592,187.62l6.914-0.272l13.246,20.19 c-2.161,0.102-4.481,0.196-6.927,0.306L390.592,187.62z M400.683,156.533c2.276-0.085,4.595-0.178,6.927-0.264l-11.501,20.997 l-6.914,0.271L400.683,156.533z M377.389,177.997l-15.178,0.586l11.48-20.988c2.739-0.093,8.294-0.314,15.19-0.603L377.389,177.997 z M386.757,131.833c-2.012,0.841-4.157,1.707-6.434,2.634L360.757,119.9l6.439-2.616L386.757,131.833z M359.849,87.232 c2.196-0.866,4.337-1.724,6.396-2.548l-3.534,23.486l-6.413,2.6L359.849,87.232z M369.367,138.942 c-4.472,1.827-9.212,3.772-14.091,5.759L335.659,130.1l14.134-5.741L369.367,138.942z M336.453,96.516 c4.064-1.606,8.282-3.279,12.503-4.935l-3.564,23.63l-14.036,5.725l3.572-23.833C335.429,96.906,335.939,96.719,336.453,96.516z M311.255,60.697l21.456,10.813c-1.839,1.172-3.81,2.412-5.856,3.703l-21.447-10.83L311.255,60.697z M304.405,28.684l0.544,24.029 l-5.861,3.695l-0.544-24.012C300.592,31.096,302.546,29.864,304.405,28.684z M316.867,81.516c-4.137,2.624-8.46,5.351-12.848,8.128 l-21.468-10.821l12.872-8.112L316.867,81.516z M288.547,38.689l0.544,24.029l-12.847,8.12l-0.556-24.02 C280.096,44.05,284.411,41.314,288.547,38.689z M235.712,395.711c0.042-1.198,0.115-2.396,0.149-3.61 c0.03,1.273,0.05,2.412,0.05,3.372L235.712,395.711z M238.302,94.774c-4.697-6.931-8.939-12.503-12.252-16.631 c8.307-5.232,20.632-13.013,33.7-21.268c1.974-1.249,3.971-2.497,5.962-3.755l0.535,24.012L238.302,94.774z M243.861,103.26 l28.705-18.135l21.455,10.822c-15.144,9.547-30.03,18.958-39.811,25.133C250.733,114.556,247.225,108.602,243.861,103.26z M257.902,382.937l-1.831-6.082l0.221-0.458l17.017,4.324c0.76,2.242,1.491,4.493,2.221,6.702L257.902,382.937z M296.298,367.775 c-2.005-1.852-4.001-3.686-5.976-5.504c-4.658-4.306-9.182-8.494-13.432-12.426c-1.474-4.146-2.413-6.719-2.413-6.744l-0.429-1.181 l-2.111-2.42c2.026-5.818,3.856-11.552,5.453-17.242l23.808,21.999L296.298,367.775z M316.136,386.104 c-3.593-3.304-7.344-6.787-11.156-10.32l4.9-23.51l11.157,10.311L316.136,386.104z M331.357,400.17 c-2.018-1.86-4.213-3.882-6.54-6.039l4.897-23.528l6.532,6.048L331.357,400.17z M342.344,368.488l-6.55-6.048l22.836-6.684 c2.264,2.046,4.489,4.052,6.651,6.014L342.344,368.488z M364.844,296.834l-18.135-9.326l26.378,4.323L364.844,296.834z M373.754,335.26l-1.295-23.12l7.886,4.052l1.295,23.222C379.206,338.123,376.587,336.738,373.754,335.26z M383.365,306.373 l-7.95-4.111l13.017-7.908l11.564,1.894L383.365,306.373z M403.546,282.404l-7.929-24.046l6.761,1.512l7.886,23.961 C408.247,283.406,405.992,282.921,403.546,282.404z M403.524,249.761l-6.77-1.537l15.859-16.58 c1.868,0.306,3.707,0.611,5.516,0.909c0.522,0.085,1.044,0.187,1.567,0.28L403.524,249.761z" fill="currentColor" />
    </g>
  </svg>
)

const SvgRailTours = ({ size = 28, color = 'white' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color }}>
    <path fill="currentColor" d="M16.375 2H7.621c-.224 0-1.399.065-2.503 1.351C4.031 4.616 4 5.862 4 6v11a2 2 0 0 0 2 2h1l-2 3h2.353l.667-1h8l.677 1H19l-2-3h1a2 2 0 0 0 2-2V6c.001-.188-.032-1.434-1.129-2.665C17.715 2.037 16.509 2 16.375 2zM10 4h4v2h-4V4zM7.5 17a1.5 1.5 0 1 1 .001-3.001A1.5 1.5 0 0 1 7.5 17zm9 0a1.5 1.5 0 1 1 .001-3.001A1.5 1.5 0 0 1 16.5 17zm1.5-5H6V8h12v4z"/>
  </svg>
)

const SvgConferences = ({ size = 28, color = 'white' }) => (
  <svg width={size} height={size} fill="#fcfcfc" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M323 816q11-18 25-40-22-35-55-85-3-4-7-7-1-1-.5-2t1.5-2q32-15 51-46-15-32-15-68 0-29 10-56-22-30-57.5-41.5t-71 0-57 41.5-21.5 67q0 33 19 61t49 42q1 1 1 2t-1 2q-4 3-6 7-44 65-66 102-9 15-9 25 0 21 37.5 36t89.5 15q34 0 68-8 1-20 15-45zm323 18q-28-48-81-126-3-5-8-9-1-1-1-2.5t2-2.5q37-18 60.5-52.5T642 566q0-38-19.5-70.5t-52-51.5-71-19-71 19-51.5 51.5-19 70.5q0 41 23.5 75.5T442 694q2 0 2 1.5t-1 2.5q-5 5-9 10-53 79-80 126-11 19-11 31 0 17 21 31.5t57 23 79 8.5 79-8.5 57-23 21-31.5q0-12-11-31zm206-672h-36v70q0 29-20.5 49.5T746 302H348v8q1 12 10 20t21 8h328l69 68q4 5 9.5 2.5t5.5-8.5l-4-62h65q13 0 22.5-9t9.5-23V194q0-13-9.5-22.5T852 162zM746 99H147q-13 0-22 9t-9 22v102q0 12 9 21.5t22 9.5h66l-13 83q-1 6 4.5 8.5t9.5-1.5l92-90h440q13 0 22-9t9-22V130q0-13-9-22t-22-9zm132 694q-23-39-65-102-3-4-7-7-1-1-1-2t1-2q30-14 49-42t19-61q0-37-22-67t-57-41.5-70.5 0T668 510q9 27 9 56 0 36-15 68 19 30 51 46 1 1 1.5 2t-.5 2q-4 3-7 7-34 51-55 85 14 22 25 40 14 25 15 45 34 8 68 8 52 0 89.5-15t37.5-36q0-10-9-25z"></path></g></svg>
)

const SvgMotorcoach = ({ size = 28, color = 'white' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color }}>
    <path fill="currentColor" d="M25,18c-3.9,0-7,3.1-7,7s3.1,7,7,7s7-3.1,7-7S28.9,18,25,18z M28.8,24.8l-3.5,1.2C25.2,26,25.1,26,25,26 c-0.2,0-0.4-0.1-0.6-0.2C24.2,25.6,24,25.3,24,25v-4c0-0.6,0.4-1,1-1s1,0.4,1,1v2.6l2.2-0.7c0.5-0.2,1.1,0.1,1.3,0.6 C29.6,24,29.3,24.6,28.8,24.8z" />
    <path fill="currentColor" d="M16,25c0-5,4-9,9-9c1.1,0,2.1,0.2,3,0.5V9.6l2,1V15c0,0.6,0.4,1,1,1s1-0.4,1-1v-5c0-0.4-0.2-0.7-0.6-0.9L28,7.4V6 c0-2.8-2.2-5-5-5H9C6.2,1,4,3.2,4,6v1.4L0.6,9.1C0.2,9.3,0,9.6,0,10v5c0,0.6,0.4,1,1,1s1-0.4,1-1v-4.4l2-1V23c0,0.9,0.4,1.7,1,2.2 V27c0,1.7,1.3,3,3,3h2c1.7,0,3-1.3,3-3v-1h3.1C16,25.7,16,25.3,16,25z M13,21.2c-0.1,0.5-0.5,0.8-1,0.8c-0.1,0-0.2,0-0.2,0l-4-1 c-0.5-0.1-0.9-0.7-0.7-1.2c0.1-0.5,0.7-0.9,1.2-0.7l4,1C12.8,20.2,13.1,20.7,13,21.2z M6,14.3V6c0-1.7,1.3-3,3-3h14c1.7,0,3,1.3,3,3 v8.3C19.5,16.5,12.5,16.5,6,14.3z" />
  </svg>
)

const ICON_MAP = { globe: Globe, camera: Camera, star: Star, location: MapPin, sun: Sun, heart: Heart, map: MapIcon, flag: Flag }

const TOUR_CATEGORIES = [
  { label: 'All Tours', value: null },
  { label: 'Adventure', value: 'adventure_tours' },
  { label: 'Cultural', value: 'cultural_tours' },
  { label: 'City Breaks', value: 'city_break_tours' },
  { label: 'Agro Tours', value: 'agro_tours' },
  { label: 'Rail Tours', value: 'rail_tours' },
  { label: 'Conferences', value: 'conference_tours' },
  { label: 'Cruises', value: 'cruises_tours' },
]

const DESTINATION_TYPE_ITEMS = [
  { title: 'Adventure', count: '1,200+ Destinations', value: 'adventure_tours', icon: 'SvgAdventure', accent: '#0369a1' },
  { title: 'Agro-Tours', count: '800+ Destinations', value: 'agro_tours', icon: 'SvgAgroTours', accent: '#16a34a' },
  { title: 'City Breaks', count: '1,500+ Destinations', value: 'city_break_tours', icon: 'SvgCityBreaks', accent: '#0f766e' },
  { title: 'Cultural Exchanges', count: '1,800+ Destinations', value: 'cultural_tours', icon: 'SvgCultureExchange', accent: '#7c3aed' },
  { title: 'Cruises', count: '600+ Destinations', value: 'cruises_tours', icon: 'IoIosBoat', accent: '#0284c7' },
  { title: 'Heritage', count: '700+ Destinations', value: 'cultural_tours', icon: 'MdFamilyRestroom', accent: '#b45309' },
  { title: 'Rail Tours', count: '450+ Destinations', value: 'rail_tours', icon: 'SvgRailTours', accent: '#f97316' },
  { title: 'Sports Tours', count: '900+ Destinations', value: 'sports_tours', icon: 'HiTrophy', accent: '#dc2626' },
  { title: 'Conferences', count: '300+ Destinations', value: 'conference_tours', icon: 'SvgConferences', accent: '#4f46e5' },
  { title: 'Expos', count: '150+ Destinations', value: 'conference_tours', icon: 'HiPresentationChartLine', accent: '#0891b2' },
  { title: 'Motorcoach Tours', count: '500+ Destinations', value: 'motorcoach_tours', icon: 'SvgMotorcoach', accent: '#475569' },
]

const DESTINATION_ICON_MAP = {
  SvgAdventure,
  SvgAgroTours,
  SvgCityBreaks,
  SvgCultureExchange,
  IoIosBoat,
  MdFamilyRestroom,
  SvgRailTours,
  HiTrophy,
  SvgConferences,
  HiPresentationChartLine,
  SvgMotorcoach,
}

const DESTINATION_FEATURES = [
  { title: 'Personalized Experiences', desc: 'We tailor every journey to your style, pace, and priorities.', icon: 'HiUserCircle' },
  { title: 'Trusted Worldwide', desc: 'Verified partners in 195+ countries.', icon: 'GiEarthAfricaEurope' },
  { title: 'Best Price Guarantee', desc: 'Competitive rates, real value, always.', icon: 'HiShieldCheck' },
  { title: '24/7 Travel Support', desc: 'We are with you every step of the way.', icon: 'HiPhone' },
]

// Category values are stored as suffixed slugs ('adventure_tours'); tolerate bare slugs ('adventure')
const DEST_TYPE_CATEGORY_VALUES = DESTINATION_TYPE_ITEMS.map(i => i.value)
const normaliseDestCat = (raw) => {
  if (!raw) return ''
  if (DEST_TYPE_CATEGORY_VALUES.includes(raw)) return raw
  const suffixed = raw + '_tours'
  return DEST_TYPE_CATEGORY_VALUES.includes(suffixed) ? suffixed : raw
}

const COUNTRY_HOTELS = [
  { title: 'Luxury Beachfront Resorts', desc: 'Relax in premium oceanfront villas and unwind with spa, pool and seaside dining.', img: 'https://images.unsplash.com/photo-1501117716987-c8e4c8c7db0b?auto=format&fit=crop&w=900&q=80' },
  { title: 'Boutique City Hotels', desc: 'Stay in stylish downtown properties near restaurants, museums, and nightlife.', img: 'https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=900&q=80' },
  { title: 'Safari Lodges', desc: 'Sleep close to nature in elegant lodges with guided game drives and private balconies.', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80' },
  { title: 'Mountain Retreats', desc: 'Experience scenic hillside escapes with fresh air, hiking access, and quiet luxury.', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80' },
  { title: 'Historic Charms', desc: 'Stay in heritage riads and boutique properties that celebrate local culture.', img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80' },
  { title: 'Wellness Hideaways', desc: 'Recharge with wellness programs, yoga, and curated spa experiences.', img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80' },
]

const COUNTRY_HOTELS_BY_COUNTRY = {
  'visit-jor': [
    { id: 1, name: 'Mövenpick Resort Petra', description: 'A comfortable Petra hotel directly opposite the visitor centre, offering a rooftop terrace, generous rooms, and an ideal base for exploring Jordan\'s ancient Nabataean city.', image: '/images/Mövenpick Resort Petra.jpg' },
    { id: 2, name: 'W Amman', description: 'A modern hotel in Abdali with panoramic Amman views, contemporary rooms, and easy access to the capital\'s restaurants, galleries, and historic centre.', image: '/images/W Amman.jpg' },
    { id: 3, name: 'Kempinski Hotel Ishtar Dead Sea', description: 'A polished Dead Sea resort with private beach access, mineral-rich spa treatments, and a restful setting for floating, wellness, and Jordanian hospitality.', image: '/images/Kempinski Hotel Ishtar Dead Sea.jpg' },
  ],
  'visit-rw': [
    { id: 1, name: 'Radisson Blu Hotel & Convention Centre, Kigali', description: "Kigali's premier luxury hotel offering world-class accommodation, fine dining restaurants, a state-of-the-art spa, and panoramic city views. The perfect base for exploring Rwanda's vibrant capital.", image: '/images/radisonn.webp' },
    { id: 2, name: 'Kigali Marriott Hotel', description: "An iconic luxury property in the heart of Kigali featuring elegant rooms, exceptional dining, a full-service spa, and perfect access to the city's best attractions, shopping, and nightlife.", image: '/images/mariott.jpg' },
    { id: 11, name: 'The Pinnacle Kigali', description: "A premium boutique lodge combining luxury accommodation with authentic Rwandan hospitality, offering stunning views, exceptional cuisine, and curated experiences that celebrate the country's rich culture and natural beauty.", image: '/images/the pinnaclei.jpg' },
    { id: 10, name: "One&Only Gorilla's Nest", description: "An ultra-luxury wilderness retreat near Volcanoes National Park, offering exclusive gorilla trekking experiences, world-class hospitality, gourmet dining, and unparalleled immersion in Rwanda's pristine nature.", image: '/images/One&Only Gorilla\'s Nest.jpg' },
    { id: 9, name: 'Hôtel des Mille Collines', description: 'A landmark Kigali hotel known for its iconic history, refined hospitality, and elegant rooms that combine comfort with timeless character.', image: '/images/swimming-pool-facade.jpg' },
    { id: 8, name: 'Four Points by Sheraton Kigali', description: 'A polished city retreat with intuitive service, comfortable rooms, and a convenient base for meetings, shopping, and cultural discovery.', image: '/images/hotel-exterior-daytime.jpg' },
  ],
  'visit-ca': [
    { id: 1, name: 'Fairmont Banff Springs', description: 'A castle-like luxury hotel in Banff with stunning mountain views, world-class amenities, and access to the Canadian Rockies.', image: '/images/felipe-souza-LxqlBRpTBvc-unsplash.jpg' },
    { id: 2, name: 'Le Méridien Versailles', description: 'An elegant hotel in Montreal offering French-Canadian luxury, exceptional service, and prime access to the city’s culture and attractions.', image: '/images/sens-hotel-montreal-pic-1.jpg' },
    { id: 3, name: 'Château Frontenac', description: 'An iconic historic hotel in Quebec City offering luxurious accommodation and commanding views of the St. Lawrence River.', image: '/images/clement-proust-mWcg6CsDS_g-unsplash.jpg' },
  ],
  'visit-us': [
    { id: 1, name: 'The Plaza Hotel', description: 'A legendary luxury hotel on Fifth Avenue in New York City offering iconic views of Central Park and world-class hospitality.', image: '/images/jen-dries-xtuW2_Yj2ao-unsplash.jpg' },
    { id: 2, name: 'Bellagio Las Vegas', description: 'A world-renowned luxury resort offering stunning fountains, fine dining, high-end shopping, and top entertainment on the Las Vegas Strip.', image: '/images/david-vives-4C30OtQ6gNQ-unsplash.jpg' },
    { id: 3, name: 'Grand Canyon Village Hotel', description: "Located at the South Rim of the Grand Canyon, offering comfortable accommodation and direct access to one of Earth's natural wonders.", image: '/images/the-grand-hotel-at-the.jpg' },
  ],
}

const COUNTRY_VENUES = {
  'visit-jor': [
    { title: 'King Hussein Bin Talal Convention Centre', desc: 'A premier Dead Sea venue for conferences, exhibitions, and destination events, supported by resort accommodation and dramatic Jordan Valley scenery.', img: '/images/King Hussein Bin Talal Convention Centre.jpg' },
    { title: 'Royal Cultural Center Amman', desc: 'A leading Amman venue for performances, cultural programs, conferences, and gatherings celebrating Jordanian arts and public life.', img: '/images/Royal Cultural Center Amman.jpg' },
    { title: 'Petra Convention Centre', desc: 'A distinctive event setting near Wadi Musa, suited to cultural programs, private dinners, and gatherings inspired by Petra\'s Nabataean heritage.', img: '/images/Petra Convention Centre.jpg' },
  ],
  'visit-rw': [
    { title: 'Norrsken Kigali', desc: 'A creative community and innovation venue in Kigali for founders, workshops, cultural programming, and thoughtful gatherings.', img: '/images/Norrsken Kigali.jpg' },
    { title: 'Kigali Convention Centre', desc: 'A landmark dome-shaped venue with premium conference rooms, auditoriums, exhibition space, and executive facilities in the heart of Kigali.', img: '/images/Kigali Convention Centre.jpg' },
    { title: 'Kigali Genocide Memorial', desc: 'A meaningful setting for remembrance, learning, and carefully guided cultural programs that connect visitors with Rwanda’s history.', img: '/images/Kigali Genocide Memorial.jpg' },
    { title: 'BK Arena', desc: 'A modern Kigali arena for major concerts, sporting events, conferences, and high-energy community celebrations.', img: '/images/BK Arena.jpg' },
    { title: 'Intare Conference Arena', desc: 'A spacious Kigali event setting for conferences, private celebrations, launches, and destination meetings.', img: '/images/Intare Conference Arena.jpg' },
    { title: 'Zaria Court Kigali', desc: 'A refined Kigali venue for private celebrations, elegant gatherings, receptions, and memorable events in a polished setting.', img: '/images/zaria court kigali.jpg' },
  ],
  'visit-ke': [
    { title: 'Sarit Centre', desc: 'A premier lifestyle and event venue for conferences, private events, and entertainment experiences.', img: '/images/Kenya.jpg' },
    { title: 'KICC Nairobi', desc: 'Kenya’s leading convention venue with superior conference facilities and high-impact event support.', img: '/images/Kenya.jpg' },
    { title: 'Masai Mara Bush Venue', desc: 'A scenic safari venue designed for exclusive retreats, incentives, and luxury outdoor experiences.', img: '/images/Kenya.jpg' },
  ],
  'visit-tz': [
    { title: 'Dar es Salaam Conference Centre', desc: 'A flexible meeting venue for corporate events, private dinners, and high-profile conferences.', img: '/images/Tanzania.jpg' },
    { title: 'Zanzibar Beach Lounge', desc: 'A breathtaking coastal venue ideal for weddings, destination events, and sunset celebrations.', img: '/images/Tanzania.jpg' },
    { title: 'Serengeti Camp Events', desc: 'A luxury bush venue bringing iconic wildlife scenery into memorable safari gatherings.', img: '/images/Tanzania.jpg' },
  ],
  'visit-gh': [
    { title: 'Accra International Conference Centre', desc: 'A major venue for trade shows, business forums, and cultural events in West Africa.', img: '/images/Ghana.jpg' },
    { title: 'Cape Coast Event Grounds', desc: 'A coastal venue suited to scenic retreats, festivals, and destination meetings.', img: '/images/Ghana.jpg' },
    { title: 'Kumasi Cultural Hall', desc: 'A vibrant event space for cultural showcases, private gatherings, and regional celebrations.', img: '/images/Ghana.jpg' },
  ],
  'visit-za': [
    { title: 'Cape Town International Convention Centre', desc: 'A world-class venue for conferences, expos, and premium corporate events by the waterfront.', img: '/images/Southafrica.jpg' },
    { title: 'Table Mountain Event Decks', desc: 'Iconic venue spaces with dramatic views designed for unforgettable destination occasions.', img: '/images/Southafrica.jpg' },
    { title: 'Kruger Bush Lodge Venue', desc: 'An immersive safari setting for luxury offsite events and incentive travel experiences.', img: '/images/Southafrica.jpg' },
  ],
  'visit-ma': [
    { title: 'Marrakech Convention Centre', desc: 'A top-tier venue for international gatherings, exhibitions, and elevated destination events.', img: '/images/Morroco.jpg' },
    { title: 'Riad Courtyard Events', desc: 'Private luxury venues blending Moroccan design with intimate hospitality and ceremony settings.', img: '/images/Morroco.jpg' },
    { title: 'Atlas Mountain Retreat Hall', desc: 'A beautiful mountain venue for wellness retreats, private dinners, and curated experiences.', img: '/images/Morroco.jpg' },
  ],
  'visit-ca': [
    { title: 'Montreal Conference Centre', desc: 'A premier conference and event destination with facilities designed for high-impact gatherings.', img: '/images/Montreal Conference Centre.jpg' },
    { title: 'Old Quebec Heritage Hall', desc: 'Charm-filled event spaces set amid historic architecture and picturesque European streetscapes.', img: '/images/Old Quebec Heritage Hall.jpg' },
    { title: 'Canadian Rockies Lodge', desc: 'A scenic luxury venue for meetings, retreats, and incentive escapes in breathtaking mountain surroundings.', img: '/images/Canadian Rockies Lodge.jpg' },
    { title: 'Toronto Metro Convention Centre', desc: 'A major downtown venue for conferences, exhibitions, product launches, and high-capacity business events.', img: '/images/Toronto Metro Convention Centre.jpg' },
    { title: 'Vancouver Waterfront Pavilion', desc: 'A bright coastal venue for receptions, corporate retreats, and destination celebrations with mountain and harbor views.', img: '/images/Vancouver Waterfront Pavilion.jpg' },
  ],
  'visit-us': [
    { title: 'New York Midtown Convention Center', desc: 'City-center venue for meetings, exhibitions, and high-profile corporate events.', img: '/images/New York Midtown Convention Center.jpg' },
    { title: 'Grand Canyon Lodge Events', desc: 'A memorable venue for outdoor gatherings and exclusive retreat experiences in the canyon landscape.', img: '/images/Grand Canyon Lodge Events.jpg' },
    { title: 'San Francisco Waterfront Pavilion', desc: 'A dynamic venue for networking events, destination trade shows, and coastal celebrations.', img: '/images/San Francisco Waterfront Pavilion.jpg' },
    { title: 'Chicago Lakeside Forum', desc: 'A polished urban venue for conventions, executive gatherings, and waterfront celebrations in the heart of Chicago.', img: '/images/Chicago Lakeside Forum.jpg' },
    { title: 'Miami Beach Event House', desc: 'A sunlit coastal venue for incentive travel, private dinners, brand events, and memorable celebrations.', img: '/images/Miami Beach Event House.jpg' },
  ],
  'visit-ug': [
    { title: 'Kampala Serena Conference Hall', desc: 'A polished business venue ideal for meetings, conventions, and high-end corporate gatherings.', img: '/images/uganda.jpg' },
    { title: 'Bwindi Retreat Lodge', desc: 'An intimate venue for private safari conferencing, staff retreats, and destination events.', img: '/images/uganda.jpg' },
    { title: 'Queen Elizabeth Safari Pavilion', desc: 'A scenic wildlife venue for memorable leisure, networking, and incentive experiences.', img: '/images/uganda.jpg' },
  ],
  'visit-ng': [
    { title: 'Lagos Business District Events Hall', desc: 'A sophisticated venue for conferences, brand showcases, and executive gatherings.', img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg' },
    { title: 'Lekki Waterfront Pavilion', desc: 'A modern coastal venue for social events, luxury launches, and destination celebrations.', img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg' },
    { title: 'Abuja Convention Place', desc: 'A central event venue designed for summits, trade fairs, and multi-day conferences.', img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg' },
  ],
  'visit-eg': [
    { title: 'Cairo International Convention Centre', desc: 'A high-capacity venue for conferences, exhibitions, and landmark corporate events.', img: '/images/egypt.jpg' },
    { title: 'Nile View Ballroom', desc: 'An elegant riverfront venue ideal for luxury receptions, gala dinners, and special celebrations.', img: '/images/egypt.jpg' },
    { title: 'Sharm El Sheikh Beach Pavilion', desc: 'A resort destination venue for incentive programs and seaside events shaped by the Red Sea.', img: '/images/egypt.jpg' },
  ],
}

export const CountryTabPage = ({ countrySlug, tab }) => {
  if (tab === 'tours' || tab === 'destinations') return <CountryToursPage countrySlug={countrySlug} />

  const dataSlug = countrySlug.startsWith('discover-') ? `visit-${countrySlug.slice('discover-'.length)}` : countrySlug
  const country = useCountryBySlug(COUNTRY_DB_SLUG_MAP[dataSlug] || dataSlug)
  const countryName = country?.name || countrySlug

  const tabItems = (() => {
    if (tab === 'accommodations') {
      return (COUNTRY_HOTELS_BY_COUNTRY[dataSlug] || COUNTRY_HOTELS).map((item, index) => ({
        title: item.title || item.name,
        desc: item.desc || item.description,
        image: item.img || item.image,
        id: item.id || `${item.title}-${index}`,
      }))
    }

    if (tab === 'venues') {
      return (COUNTRY_VENUES[dataSlug] || []).map((item, index) => ({
        title: item.title,
        desc: item.desc,
        image: item.img || item.image,
        id: `${item.title}-${index}`,
      }))
    }

    return (PLACES_BY_COUNTRY[dataSlug] || []).map((item) => ({
      title: item.name,
      desc: item.description,
      image: item.image,
      id: item.id,
    }))
  })()

  const tabTitleMap = {
    destinations: 'Destinations',
    accommodations: 'Accommodations',
    venues: 'Venues',
  }

  const heroLabel = tabTitleMap[tab] || 'Destinations'
  const introText = {
    destinations: `Explore the most iconic places, iconic landscapes, and unforgettable stops in ${countryName}.`,
    accommodations: `Find refined stays, luxury hotels, and countryside retreats crafted for every style of travel in ${countryName}.`,
    venues: `Discover exceptional meeting spaces, event venues, and inspiring destinations for conferences, gatherings, and private celebrations in ${countryName}.`,
  }[tab] || `Explore ${countryName}.`
  const heroImage = {
    destinations: '/images/tours page.jpg',
    accommodations: '/images/accomodation.jpg',
    venues: '/images/venues.jpg',
  }[tab] || '/images/tours page.jpg'

  return (
    <div className={tab === 'venues' ? 'country-venues-page' : ''} style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <SubdomainNav label={countryName} showCountryTabs countrySlug={countrySlug} activeTab={tab === 'accommodations' ? '/accommodations' : tab === 'venues' ? '/venues' : '/'} />
      <section style={{ padding: '120px 24px 48px', position: 'relative', overflow: 'hidden', backgroundImage: `url("${heroImage}")`, backgroundSize: 'cover', backgroundPosition: 'center', color: 'white' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,31,50,0.82), rgba(3,105,161,0.48))' }} />
        <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '7px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '20px' }}>
            <MapPin size={12} style={{ color: '#7dd3fc' }} />
            <span style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase' }}>Forever Young Tours · {countryName}</span>
          </div>
          <h1 style={{ margin: 0, fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)', fontWeight: 900, letterSpacing: '-0.04em' }}>{heroLabel}</h1>
          <p style={{ marginTop: '14px', maxWidth: '700px', fontSize: '1rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.86)' }}>{introText}</p>
        </div>
      </section>

      {tab === 'accommodations' && (
        <section style={{ padding: '48px 24px 18px' }}>
          <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#b45309', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '14px' }}>Luxury Accommodations</span>
              <h2 className="country-section-title">Where to Stay in {countryName}</h2>
            </div>
            <div className="country-hotel-rows">
              {(COUNTRY_HOTELS_BY_COUNTRY[dataSlug] || COUNTRY_HOTELS).map((item, index) => (
                <article key={item.id || `${item.title}-${index}`} className={`country-hotel-row${index % 2 ? ' reverse' : ''}`}>
                  <div className="country-hotel-image"><img src={item.img || item.image} alt={item.title || item.name} loading="lazy" /></div>
                  <div className="country-hotel-copy">
                    <p className="country-hotel-kicker">{index % 2 ? 'Classic Accommodation' : 'Luxury Accommodation'} <span>in</span></p>
                    <h3>{item.title || item.name}</h3>
                    <p>{item.desc || item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {tab === 'venues' && (
        <section style={{ padding: '48px 24px 18px', background: '#f8fafc' }}>
          <div style={{ maxWidth: '1180px', margin: '0 auto', textAlign: 'center' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '14px' }}>Featured Venues</span>
            <h2 className="country-section-title">Venues in {countryName}</h2>
            <p style={{ maxWidth: '640px', margin: '14px auto 0', color: '#587089', fontSize: '1.02rem', lineHeight: 1.7 }}>Find distinctive spaces for conferences, celebrations, retreats, and unforgettable gatherings.</p>
          </div>
        </section>
      )}

      <section style={{ padding: tab === 'accommodations' ? '32px 24px 90px' : tab === 'venues' ? '18px 24px 90px' : '48px 24px 90px', display: tab === 'accommodations' ? 'none' : 'block' }}>
        <div className={tab === 'venues' ? 'country-venues-grid' : ''} style={{ maxWidth: '1180px', margin: '0 auto', display: 'grid', gridTemplateColumns: tab === 'venues' ? 'repeat(3, minmax(0, 1fr))' : 'repeat(auto-fit, minmax(260px, 1fr))', gap: tab === 'venues' ? '30px' : '22px' }}>
          {tabItems.length > 0 ? tabItems.map((item, index) => (
            <div key={item.id} className={tab === 'venues' ? 'country-venue-card' : ''} style={{ background: '#fff', borderRadius: '22px', overflow: 'hidden', border: '1px solid rgba(14,165,233,0.12)', boxShadow: '0 14px 36px rgba(15,23,42,0.08)' }}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="country-venue-body" style={{ padding: '20px 18px 22px' }}>
                {tab === 'venues' && <span className="country-venue-number">0{index + 1}</span>}
                <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem', fontWeight: 800, color: '#0c1f32' }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: '#475569', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            </div>
          )) : (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', background: '#fff', borderRadius: '18px', padding: '32px', boxShadow: '0 10px 26px rgba(15,23,42,0.06)' }}>
              <h3 style={{ margin: 0, color: '#0c1f32', fontSize: '1.4rem' }}>No {heroLabel.toLowerCase()} available yet.</h3>
            </div>
          )}
        </div>
      </section>
      <style>{`
        .country-hotel-rows { display: grid; gap: 6px; }
        .country-hotel-row { display: grid; grid-template-columns: 1.45fr 0.85fr; min-height: 360px; background: #fff; }
        .country-hotel-row.reverse { grid-template-columns: 0.85fr 1.45fr; }
        .country-hotel-row.reverse .country-hotel-image { order: 2; }
        .country-hotel-row.reverse .country-hotel-copy { order: 1; }
        .country-hotel-image { min-height: 360px; overflow: hidden; }
        .country-hotel-image img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .country-hotel-copy { display: flex; flex-direction: column; justify-content: center; padding: clamp(28px, 5vw, 64px); }
        .country-hotel-kicker { margin: 0 0 10px; color: #202020; font-size: 1rem; font-weight: 800; }
        .country-hotel-kicker span { font-weight: 400; }
        .country-hotel-copy h3 { margin: 0 0 30px; color: #363636; font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 400; line-height: 1.08; }
        .country-hotel-copy > p:not(.country-hotel-kicker) { margin: 0 0 28px; color: #475569; font-size: 1rem; line-height: 1.6; }
        .country-venues-page .country-venues-grid { align-items: stretch; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
        .country-venue-card { position: relative; border: 1px solid rgba(226,232,240,0.95) !important; transition: transform 0.25s ease, box-shadow 0.25s ease; display: flex; flex-direction: column; min-height: 500px; }
        .country-venue-card > img { display: block; width: 100%; height: 326px; object-fit: cover; flex: 0 0 326px; }
        .country-venue-body { flex: 1; display: flex; flex-direction: column; }
        .country-venue-body h3 { min-height: 48px; }
        .country-venue-body p:last-child { flex: 1; }
        .country-venue-card:hover { transform: translateY(-6px); box-shadow: 0 20px 42px rgba(14,165,233,0.18) !important; }
        .country-venue-number { display: block; margin-bottom: 10px; color: #0ea5e9; font-size: 0.72rem; font-weight: 900; letter-spacing: 0.16em; }
        @media (max-width: 700px) {
          .country-hotel-row, .country-hotel-row.reverse { grid-template-columns: 1fr; }
          .country-hotel-row.reverse .country-hotel-image, .country-hotel-row.reverse .country-hotel-copy { order: initial; }
          .country-hotel-image { min-height: 260px; }
          .country-venues-page .country-venues-grid { grid-template-columns: 1fr !important; gap: 18px !important; }
          .country-venue-card { min-height: 0; }
          .country-venue-card > img { height: 260px; flex-basis: 260px; }
        }
        @media (min-width: 701px) and (max-width: 1050px) {
          .country-venues-page .country-venues-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
      `}</style>
      <Footer />
    </div>
  )
}

const CountryToursPage = ({ countrySlug }) => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [tourSearch, setTourSearch] = useState('')
  const dataSlug = countrySlug.startsWith('discover-') ? `visit-${countrySlug.slice('discover-'.length)}` : countrySlug
  const data = COUNTRY_DATA[dataSlug] || {}
  const queryCountrySlug = COUNTRY_DB_SLUG_MAP[dataSlug] || dataSlug
  const country = useCountryBySlug(queryCountrySlug)
  const countryName = country?.name || data.name || countrySlug
  const idTours = useToursByCountry(country?._id)
  const nameTours = useToursByDestinationCountry(countryName)
  const category = searchParams.get('category')
  const tours = useMemo(() => {
    const unique = new Map()
    ;[...(idTours || []), ...(nameTours || [])].forEach(tour => {
      if (tour?._id) unique.set(tour._id, tour)
    })
    const query = tourSearch.trim().toLowerCase()
    return Array.from(unique.values()).filter(tour => {
      if (category) {
        const tourCategory = tour.category?.endsWith('_tours') ? tour.category : `${tour.category}_tours`
        if (tour.category !== category && tourCategory !== category) return false
      }
      if (!query) return true
      return [tour.name, tour.description, tour.destination, tour.destinationCountry]
        .filter(Boolean)
        .some(value => value.toLowerCase().includes(query))
    })
  }, [idTours, nameTours, category, tourSearch])

  const categories = [
    { label: 'All Categories', value: '' },
    { label: 'Adventure', value: 'adventure_tours' },
    { label: 'Cultural', value: 'cultural_tours' },
    { label: 'City Breaks', value: 'city_break_tours' },
    { label: 'Agro Tours', value: 'agro_tours' },
    { label: 'Cruises', value: 'cruises_tours' },
    { label: 'Rail Tours', value: 'rail_tours' },
    { label: 'Conferences', value: 'conference_tours' },
    { label: 'Sports', value: 'sports_tours' },
    { label: 'Motorcoach', value: 'motorcoach_tours' },
  ]

  const setCategory = (value) => {
    const path = `/subdomains/country/${countrySlug}/destinations`
    navigate(value ? `${path}?category=${encodeURIComponent(value)}` : path)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#eaf7ff', fontFamily: FONT }}>
      <SubdomainNav label={countryName} showCountryTabs countrySlug={countrySlug} activeTab="/destinations" />
      <section style={{ padding: '120px 24px 48px', position: 'relative', overflow: 'hidden', backgroundImage: 'url("/images/tours page.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', color: 'white' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,31,50,0.82), rgba(3,105,161,0.48))' }} />
        <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#bae6fd', marginBottom: '14px' }}>Forever Young Tours · {countryName}</div>
          <h1 style={{ margin: 0, fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)', fontWeight: 900 }}>Destinations in {countryName}</h1>
          <p style={{ margin: '14px 0 0', maxWidth: '700px', fontSize: '1rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.86)' }}>
            {category ? `Explore ${category.replaceAll('_', ' ')} in ${countryName}.` : `Explore every available destination in ${countryName}.`}
          </p>
        </div>
      </section>
      <section style={{ padding: '40px 24px 90px' }}>
        <div className="country-tours-layout" style={{ maxWidth: '1180px', margin: '0 auto' }}>
          <div className="country-tour-search" style={{ gridColumn: '1 / -1' }}>
            <label htmlFor="country-tour-search" style={{ display: 'block', marginBottom: '8px', color: '#10243a', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Search destinations in {countryName}</label>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input id="country-tour-search" type="search" value={tourSearch} onChange={event => setTourSearch(event.target.value)} placeholder={`Search ${countryName} destinations...`} style={{ width: '100%', boxSizing: 'border-box', padding: '15px 18px 15px 46px', border: '1px solid #cbd5e1', borderRadius: '14px', background: '#fff', color: '#10243a', fontFamily: FONT, fontSize: '1rem', outline: 'none', boxShadow: '0 4px 16px rgba(15,23,42,0.06)' }} />
            </div>
          </div>
          <aside className="country-tours-filters" style={{ background: '#fff', border: '1px solid #dbe7f0', borderRadius: '18px', padding: '22px 18px', alignSelf: 'start' }}>
            <h2 style={{ margin: '0 0 22px', fontSize: '1rem', color: '#10243a' }}>Filters</h2>
            <p style={{ margin: '0 0 10px', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8' }}>Category</p>
            <div style={{ display: 'grid', gap: '4px' }}>
              {categories.map(item => (
                <button key={item.value} type="button" onClick={() => setCategory(item.value)} style={{ border: 0, borderRadius: '10px', padding: '10px 12px', textAlign: 'left', cursor: 'pointer', background: (category || '') === item.value ? 'linear-gradient(135deg,#0ea5e9,#0369a1)' : 'transparent', color: (category || '') === item.value ? '#fff' : '#374151', fontWeight: 700, fontFamily: FONT }}>
                  {item.label}
                </button>
              ))}
            </div>
          </aside>
          <div className="country-tours-results">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', color: '#64748b' }}>
              <strong style={{ color: '#10243a' }}>{tours.length} destinations</strong>
              <span>{category ? categories.find(item => item.value === category)?.label || category : 'All categories'}</span>
            </div>
            {tours.length > 0 ? (
              <div className="country-tour-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '30px', width: '100%' }}>
                {tours.map(tour => <TourCard key={tour._id} tour={tour} skipSubscription onViewDetails={() => navigate(buildCountryTourUrl(countrySlug, tour._id))} />)}
              </div>
            ) : (
              <div style={{ background: '#fff', borderRadius: '18px', padding: '36px', color: '#0c1f32', textAlign: 'center' }}>
                <h2 style={{ margin: 0 }}>No destinations found for {countryName}.</h2>
              </div>
            )}
          </div>
        </div>
      </section>
      <style>{`
        .country-tours-layout { display: grid; grid-template-columns: 248px minmax(0, 1fr); gap: 28px; }
        .country-tour-cards { align-items: stretch; }
        .country-tour-cards > * { min-width: 0; height: 100%; }
        @media (max-width: 899px) { .country-tours-layout { grid-template-columns: 1fr; } .country-tours-filters { margin-bottom: 24px; } }
        @media (min-width: 641px) and (max-width: 1100px) { .country-tour-cards { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }
        @media (max-width: 640px) { .country-tour-cards { grid-template-columns: 1fr !important; gap: 18px !important; } }
      `}</style>
      <Footer />
    </div>
  )
}

// ── COMPONENT: PLACES TO VISIT SECTION ──────────────────────────
const PlacesToVisitSection = ({ places, countryName, countrySlug }) => {
  return (
    <section className="reveal-section cp-section-pad" style={{ background: '#ffffff' }}>
      <style>{`
        .places-visit-container { width: 100%; margin: 0; }
        .places-visit-heading { max-width: 1100px; margin: 0 auto clamp(32px, 5vw, 48px); padding: 0 24px; text-align: center; }
        .places-visit-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); width: 100vw; margin-left: 50%; transform: translateX(-50%); }
        .places-visit-tile { display: block; min-width: 0; color: #0c1f32; text-decoration: none; background: white; }
        .places-visit-tile-copy { min-height: 112px; padding: 18px 16px 14px; text-align: center; }
        .places-visit-tile-kicker { display: block; margin-bottom: 8px; color: #1e293b; font-size: 0.72rem; font-family: ${FONT}; }
        .places-visit-tile-title { margin: 0; font-size: clamp(0.95rem, 1.5vw, 1.2rem); font-weight: 700; line-height: 1.25; font-family: 'Inter', system-ui, sans-serif; }
        .places-visit-tile-image { width: 100%; height: clamp(210px, 24vw, 330px); overflow: hidden; }
        .places-visit-tile-image img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.45s ease; }
        .places-visit-tile:hover .places-visit-tile-image img { transform: scale(1.04); }
        .places-visit-feature { display: grid; grid-template-columns: 0.85fr 1.15fr; gap: clamp(24px, 5vw, 64px); align-items: center; margin-bottom: 28px; }
        .culture-feature-layout .places-visit-content { order: 1; }
        .culture-feature-layout .places-visit-image { order: 2; }
        .places-visit-image { overflow: hidden; border-radius: 22px; box-shadow: 0 12px 40px rgba(15,23,42,0.15); background: #e5e7eb; }
        .places-visit-image img {
          width: 100%;
          height: 380px;
          object-fit: cover;
          object-position: center;
          display: block;
          border-radius: 22px;
          filter: none;
          transform: none;
        }
        .places-visit-content { padding: clamp(8px, 2vw, 20px) 0; }
        .places-visit-title { font-size: clamp(1.32rem, 2.5vw, 1.9rem); font-weight: 900; color: #0c1f32; margin: 0 0 16px; line-height: 1.2; font-family: 'Inter', system-ui, sans-serif; }
        .places-visit-desc { font-size: clamp(0.88rem, 1.45vw, 1rem); color: #475569; line-height: 1.75; font-family: 'Inter', system-ui, sans-serif; margin: 0; max-width: 42rem; }
        .places-visit-actions { display: flex; align-items: center; gap: 10px; margin-top: 24px; }
        .places-visit-nav { width: 38px; height: 38px; border: 1px solid #cbd5e1; background: white; color: #0c1f32; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; border-radius: 50%; }
        .places-visit-nav:disabled { opacity: 0.35; cursor: not-allowed; }
        .places-visit-explore { display: inline-flex; align-items: center; gap: 7px; padding: 11px 18px; margin-top: 24px; background: #17243b; color: white; text-decoration: none; border-radius: 4px; font-weight: 800; font-size: 0.84rem; }
        .culture-feature-image { animation: culture-image-in 0.45s ease both; }
        @keyframes culture-image-in { from { opacity: 0.35; transform: scale(1.02); } to { opacity: 1; transform: scale(1); } }
        @media (max-width: 768px) {
          .places-visit-feature { grid-template-columns: 1fr; gap: 20px; }
          .places-visit-image { border-radius: 18px; }
          .places-visit-image img { height: 270px; border-radius: 18px; }
          .places-visit-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .places-visit-tile-copy { min-height: 92px; padding: 14px 8px 10px; }
          .places-visit-tile-image { height: 220px; }
        }
        @media (max-width: 480px) { .places-visit-tile-image { height: 170px; } .places-visit-tile-title { font-size: 0.95rem; } }
      `}</style>
      <div className="places-visit-container">
        <div className="reveal-item places-visit-heading">
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px', fontFamily: FONT }}>Explore & Discover</span>
          <h2 className="country-section-title" style={{ marginBottom: '16px' }}>Top Destinations in {countryName}</h2>
          <p className="country-section-copy" style={{ maxWidth: '640px', margin: '0 auto' }}>Discover {countryName}'s most iconic destinations.</p>
        </div>
        <div className="reveal-item places-visit-feature">
          <div className="places-visit-content">
            <h3 className="places-visit-title">{places[0].name}</h3>
            <p className="places-visit-desc">{places[0].description}</p>
            <Link className="places-visit-explore" to={`/subdomains/country/${countrySlug}/destinations`}>Explore <ArrowRight size={14} /></Link>
          </div>
          <div className="places-visit-image">
            <img src={places[0].image} alt={places[0].name} loading="lazy" />
          </div>
        </div>
        <div className="places-visit-grid" aria-label="Top destinations">
          {places.slice(1, 5).map((place) => (
            <Link key={place.id} className="places-visit-tile" to={`/subdomains/country/${countrySlug}/destinations`}>
              <div className="places-visit-tile-copy">
                <span className="places-visit-tile-kicker">{place.position === 'right' ? 'Other' : 'National Parks'}</span>
                <h3 className="places-visit-tile-title">{place.name}</h3>
              </div>
              <div className="places-visit-tile-image"><img src={place.image} alt={place.name} loading="lazy" /></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── COMPONENT: HOTELS & WHERE TO STAY SECTION ────────────────────
const HotelsSection = ({ hotels, countryName }) => {
  const [hotelIdx, setHotelIdx] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(3)

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 768) setItemsPerView(1)
      else if (window.innerWidth < 1024) setItemsPerView(2)
      else setItemsPerView(3)
    }

    updateItemsPerView()
    window.addEventListener('resize', updateItemsPerView)
    return () => window.removeEventListener('resize', updateItemsPerView)
  }, [])

  const maxStartIndex = Math.max(0, hotels.length - itemsPerView)
  const visibleHotels = hotels.slice(hotelIdx, hotelIdx + itemsPerView)

  useEffect(() => {
    setHotelIdx(prev => Math.min(prev, maxStartIndex))
  }, [maxStartIndex])

  const handlePrev = () => {
    setHotelIdx(prev => Math.max(0, prev - itemsPerView))
  }

  const handleNext = () => {
    setHotelIdx(prev => Math.min(maxStartIndex, prev + itemsPerView))
  }

  return (
    <section className="reveal-section cp-section-pad" style={{ background: '#FAF3F3' }}>
      <style>{`
        .hotels-container { max-width: 1300px; margin: 0 auto; }
        .hotels-header { text-align: center; margin-bottom: clamp(32px, 5vw, 48px); }
        .hotel-nav-control {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 26px;
          margin-bottom: 0;
        }
        .hotel-nav-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 2px solid #b45309;
          background: rgba(255,255,255,0.88);
          color: #b45309;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.22s ease;
          box-shadow: 0 6px 18px rgba(180, 83, 9, 0.12);
          padding: 0;
        }
        .hotel-nav-btn:hover:not(:disabled) {
          background: #b45309;
          color: white;
          transform: translateY(-1px) scale(1.02);
        }
        .hotel-nav-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
          transform: none;
        }

        .hotels-carousel-wrapper { overflow: hidden; position: relative; }
        .hotels-carousel-track {
          display: flex;
          gap: clamp(22px, 3vw, 36px);
          transition: transform 0.5s cubic-bezier(0.22,1,0.36,1);
          will-change: transform;
        }
        .hotel-item {
          flex: 0 0 calc((100% - (clamp(22px, 3vw, 36px) * (var(--items-per-view, 3) - 1))) / var(--items-per-view, 3));
          min-width: 0;
          display: flex;
          flex-direction: column;
          transform: rotate(var(--card-tilt, 0deg));
          transition: transform 0.3s ease;
        }
        .hotel-item:nth-child(odd) { --card-tilt: -2deg; }
        .hotel-item:nth-child(even) { --card-tilt: 0deg; }
        .hotel-item:nth-child(3n) { --card-tilt: 1.5deg; }
        .hotel-img-wrap {
          overflow: hidden;
          border-radius: 20px;
          box-shadow: 0 10px 32px rgba(15,23,42,0.12);
          flex-shrink: 0;
        }
        .hotel-img-wrap img {
          width: 100%;
          height: 280px;
          object-fit: cover;
          display: block;
          transition: none;
        }
        .hotel-item:hover { transform: rotate(0deg) translateY(-2px); }
        .hotel-text-wrap { padding: clamp(16px, 2vw, 20px); }
        .hotel-title {
          font-size: 1.15rem;
          font-weight: 900;
          color: #0c1f32;
          margin: 0 0 10px 0;
          line-height: 1.3;
          font-family: 'Inter', system-ui, sans-serif;
        }
        .hotel-desc {
          font-size: 0.92rem;
          color: #475569;
          line-height: 1.6;
          font-family: 'Inter', system-ui, sans-serif;
          margin: 0;
        }
        @media (max-width: 1024px) {
          .hotel-item { --items-per-view: 2; }
        }
        @media (max-width: 767px) {
          .hotel-item { --items-per-view: 1; }
          .hotel-img-wrap img { height: 250px; }
        }
      `}</style>

      <div className="hotels-container">
        <div className="hotels-header reveal-item">
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef08a', color: '#b45309', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px', fontFamily: FONT }}>Luxury Accommodations</span>
          <h2 className="country-section-title" style={{ marginBottom: '12px' }}>Where to Stay in {countryName}</h2>
          <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.72, fontFamily: FONT }}>Experience world-class hospitality at the finest hotels and luxury retreats.</p>
        </div>

        <div className="hotels-carousel-wrapper reveal-item" style={{ marginTop: 'clamp(32px, 5vw, 48px)' }}>
          <div className="hotels-carousel-track" style={{ transform: 'none' }}>
            {visibleHotels.map((hotel, idx) => {
              const isMiddleCard = itemsPerView > 1 && idx === Math.floor(itemsPerView / 2)
              return (
                <div key={hotel.id} className="hotel-item" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div
                    className="hotel-img-wrap"
                    style={{ order: isMiddleCard ? 2 : 1, marginBottom: isMiddleCard ? '0' : '20px' }}
                  >
                    <img src={hotel.image} alt={hotel.name} loading="lazy" />
                  </div>
                  <div
                    className="hotel-text-wrap"
                    style={{ order: isMiddleCard ? 1 : 2, marginBottom: isMiddleCard ? '20px' : '0' }}
                  >
                    <h3 className="hotel-title">{hotel.name}</h3>
                    <p className="hotel-desc">{hotel.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="hotel-nav-control" style={{ marginTop: '28px' }}>
          <button
            className="hotel-nav-btn"
            onClick={handlePrev}
            aria-label="Previous hotels"
            disabled={hotelIdx === 0}
          >
            <ChevronLeft size={16} strokeWidth={2.8} />
          </button>
          <button
            className="hotel-nav-btn"
            onClick={handleNext}
            aria-label="Next hotels"
            disabled={hotelIdx >= maxStartIndex}
          >
            <ChevronRight size={16} strokeWidth={2.8} />
          </button>
        </div>
      </div>
    </section>
  )
}

const CountryInfoCarousel = ({ items, countryName }) => {
  const [startIndex, setStartIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(4)
  const [viewportWidth, setViewportWidth] = useState(1280)

  useEffect(() => {
    const update = () => {
      const nextWidth = window.innerWidth
      setViewportWidth(nextWidth)
      setVisibleCount(nextWidth < 640 ? 1 : nextWidth < 980 ? 2 : 4)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxStart = Math.max(0, items.length - visibleCount)
  const gap = 28
  const getCardWidth = () => {
    const availableWidth = Math.min(viewportWidth, 1280) - 48
    if (viewportWidth < 640) return Math.max(220, availableWidth)
    if (viewportWidth < 980) return Math.max(220, (availableWidth - gap) / 2)
    return Math.max(220, (availableWidth - gap * (visibleCount - 1)) / visibleCount)
  }
  const offsetPixels = startIndex * (getCardWidth() + gap)

  useEffect(() => setStartIndex(index => Math.min(index, maxStart)), [maxStart])

  return (
    <section className="reveal-section cp-section-pad country-info-section" style={{ background: '#f3efe9' }}>
      <style>{`
        .country-info-wrap { max-width: 1280px; margin: 0 auto; }
        .country-info-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; margin-bottom: 26px; }
        .country-info-header-text { flex: 1; min-width: 0; }
        .country-info-header h2 {
          margin: 0;
          color: #0f1c2b;
          font-size: clamp(2.05rem, 2.65vw, 2.8rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1.12;
          font-family: ${FONT};
        }
        .country-info-header-copy {
          margin: 10px 0 0;
          color: #587089;
          font-size: clamp(0.9rem, 1.15vw, 1.05rem);
          line-height: 1.72;
          font-family: ${FONT};
          max-width: 680px;
        }
        .country-info-controls { display: flex; gap: 10px; flex-shrink: 0; }
        .country-info-control { width: 42px; height: 34px; border: 1px solid #d7d1c8; border-radius: 18px; background: rgba(255, 255, 255, 0.7); color: #0f1c2b; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .country-info-control:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 5px 14px rgba(15, 23, 42, 0.08); }
        .country-info-control:disabled { opacity: 0.35; cursor: not-allowed; }
        .country-info-viewport { overflow: hidden; }
        .country-info-grid {
          display: flex;
          align-items: stretch;
          gap: 28px;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .country-info-card {
          flex: 0 0 auto;
          width: var(--card-width);
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 100%;
          padding: 14px 14px 16px;
          overflow: hidden;
          border: 1px solid #e7e0d4;
          border-radius: 20px;
          background: #ffffff;
          box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06);
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }
        .country-info-card:hover, .country-info-card:focus-within { transform: translateY(-4px); box-shadow: 0 14px 28px rgba(15, 23, 42, 0.09); }
        .country-info-image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 285 / 348;
          overflow: hidden;
          border-radius: 16px;
          background: #e5e7eb;
        }
        .country-info-card img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform 0.45s ease;
        }
        .country-info-card:hover img, .country-info-card:focus-within img { transform: scale(1.05); }
        .country-info-card-title {
          margin-top: 16px;
          color: #0f1c2b;
          font-size: clamp(1.05rem, 0.8vw + 0.7rem, 1.35rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.25;
          font-family: ${FONT};
          margin-bottom: 8px;
        }
        .country-info-card-description {
          margin: 0;
          color: #4b5563;
          font-size: 0.82rem;
          line-height: 1.56;
          font-family: ${FONT};
          display: block;
          overflow: visible;
        }
        @media (max-width: 979px) {
          .country-info-header { flex-direction: column; }
        }
        @media (max-width: 639px) {
          .country-info-header { align-items: center; }
          .country-info-card { padding: 12px 12px 16px; }
        }
      `}</style>
      <div className="country-info-wrap">
        <div className="country-info-header">
          <div className="country-info-header-text">
            <h2 className="country-section-title" style={{ fontSize: 'clamp(2.05rem, 2.65vw, 2.8rem)' }}>Plan Your Journey to {countryName}</h2>
            <p className="country-info-header-copy">Explore the places, experiences, and first stops that make {countryName} unforgettable.</p>
          </div>
          <div className="country-info-controls">
            <button className="country-info-control" type="button" onClick={() => setStartIndex(index => Math.max(0, index - 1))} disabled={startIndex === 0} aria-label="Previous travel information"><ChevronLeft size={18} /></button>
            <button className="country-info-control" type="button" onClick={() => setStartIndex(index => Math.min(maxStart, index + 1))} disabled={startIndex >= maxStart} aria-label="Next travel information"><ChevronRight size={18} /></button>
          </div>
        </div>
        <div className="country-info-viewport">
          <div className="country-info-grid" style={{ transform: `translateX(-${offsetPixels}px)`, '--card-width': `${getCardWidth()}px` }}>
            {items.map(item => (
              <article key={item.title} className="country-info-card" tabIndex="0">
                <div className="country-info-image-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="country-info-card-title">{item.title}</div>
                <div className="country-info-card-description">{item.info}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const TasteCarousel = ({ dishes, countryName, getImage }) => {
  const [startIndex, setStartIndex] = useState(0)
  const [viewportWidth, setViewportWidth] = useState(1280)

  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const visibleCount = viewportWidth < 480 ? 1 : viewportWidth < 760 ? 2 : 3

  const getCardWidth = index => {
    if (viewportWidth < 420) return index % 3 === 1 ? 150 : index % 3 === 0 ? 240 : 210
    if (viewportWidth < 560) return index % 3 === 1 ? 170 : index % 3 === 0 ? 280 : 230
    if (viewportWidth < 760) return index % 3 === 1 ? 190 : index % 3 === 0 ? 320 : 270
    return index % 3 === 1 ? 250 : index % 3 === 0 ? 480 : 430
  }

  const maxStart = Math.max(0, dishes.length - 1)
  const rawOffsetPixels = dishes.slice(0, startIndex).reduce((sum, _, index) => sum + getCardWidth(index) + 20, 0)
  const offsetPixels = rawOffsetPixels

  useEffect(() => {
    setStartIndex(current => Math.min(current, maxStart))
  }, [maxStart])

  return (
    <section className="reveal-section cp-section-pad taste-section" style={{ background: '#ffffff' }}>
      <style>{`
        .taste-wrap { max-width: 1240px; margin: 0 auto; }
        .taste-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; margin-bottom: 28px; }
        .taste-header-text { flex: 1; min-width: 0; }
        .taste-header h2 {
          margin: 0;
          color: #0c1f32;
          font-size: clamp(2.05rem, 2.65vw, 2.8rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1.12;
          font-family: ${FONT};
        }
        .taste-header-copy {
          margin: 10px 0 0;
          color: #587089;
          font-size: clamp(0.9rem, 1.15vw, 1.05rem);
          line-height: 1.72;
          font-family: ${FONT};
          max-width: 680px;
        }
        .taste-controls { display: flex; align-items: center; gap: 10px; }
        .taste-control { width: 70px; height: 35px; border: 1px solid #d4d7dc; border-radius: 999px; background: rgba(255,255,255,0.35); color: #0c1f32; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease; }
        .taste-control:hover:not(:disabled) { transform: translateY(-1px); border-color: #b8bcc4; box-shadow: 0 8px 20px rgba(15,23,42,0.06); }
        .taste-control:disabled { opacity: 0.35; cursor: not-allowed; }
        .taste-carousel-viewport { overflow: hidden; }
        .taste-carousel-track {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          transition: transform 0.5s ease;
          will-change: transform;
        }
        .taste-slide {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          flex: 0 0 auto;
        }
        .taste-card {
          position: relative;
          flex: 0 0 auto;
          overflow: hidden;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 10px 20px rgba(15, 23, 42, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .taste-card:hover { transform: translateY(-3px); box-shadow: 0 16px 26px rgba(15, 23, 42, 0.1); }
        .taste-card--wide { width: 480px; height: 383px; }
        .taste-card--tall { width: 250px; height: 430px; }
        .taste-card--wide-short { width: 430px; height: 300px; }
        .taste-card-image,
        .taste-card-overlay { width: 100%; height: 100%; }
        .taste-card-image { overflow: hidden; }
        .taste-card-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform 0.55s ease;
        }
        .taste-card:hover .taste-card-image img { transform: scale(1.18); }
        .taste-card-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: flex-end;
          padding: 18px 18px 14px;
          background: linear-gradient(180deg, rgba(8,15,20,0.06) 0%, rgba(8,15,20,0.72) 100%);
          opacity: 0;
          transition: opacity 0.28s ease;
        }
        @media (hover: hover) and (pointer: fine) {
          .taste-card:hover .taste-card-overlay,
          .taste-card:focus-within .taste-card-overlay { opacity: 1; }
        }
        @media (hover: none), (pointer: coarse) {
          .taste-card-overlay { opacity: 1; }
        }
        .taste-card-copy {
          display: flex;
          flex-direction: column;
          gap: 4px;
          color: #fff;
          text-shadow: 0 2px 12px rgba(0,0,0,0.35);
        }
        .taste-card-name {
          margin: 0;
          font-size: 1.05rem;
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.02em;
          font-family: ${FONT};
        }
        .taste-card-desc {
          margin: 0;
          font-size: 0.82rem;
          line-height: 1.55;
          font-family: ${FONT};
          max-width: 28ch;
        }
        @media (max-width: 767px) {
          .taste-header { align-items: flex-start; flex-direction: column; }
          .taste-header-copy { max-width: 100%; }
          .taste-controls { width: 100%; justify-content: flex-end; }
          .taste-control { width: 60px; }
          .taste-card--wide { width: min(74vw, 320px); height: 240px; }
          .taste-card--wide-short { width: min(66vw, 280px); height: 220px; }
          .taste-card--tall { width: min(42vw, 170px); height: 240px; }
          .taste-card-overlay {
            opacity: 1;
            padding: 14px 14px 12px;
            background: linear-gradient(180deg, rgba(8,15,20,0.08) 0%, rgba(8,15,20,0.72) 100%);
          }
          .taste-card-image img { transform: none; }
          .taste-card:hover .taste-card-image img { transform: none; }
          .taste-card-name { font-size: 0.96rem; }
          .taste-card-desc { max-width: 22ch; font-size: 0.73rem; line-height: 1.45; }
        }
      `}</style>
      <div className="taste-wrap">
        <div className="taste-header">
          <div className="taste-header-text">
            <h2 className="country-section-title">Taste of {countryName}</h2>
            <p className="taste-header-copy">Sample the local flavours, seasonal favourites, and signature dishes that define {countryName}'s culinary identity.</p>
          </div>
          <div className="taste-controls">
            <button className="taste-control" type="button" onClick={() => setStartIndex(index => Math.max(0, index - 1))} disabled={startIndex === 0} aria-label="Previous dishes"><ChevronLeft size={18} /></button>
            <button className="taste-control" type="button" onClick={() => setStartIndex(index => Math.min(maxStart, index + 1))} disabled={startIndex >= maxStart} aria-label="Next dishes"><ChevronRight size={18} /></button>
          </div>
        </div>

        <div className="taste-carousel-viewport">
          <div className="taste-carousel-track" style={{ transform: `translateX(-${offsetPixels}px)` }}>
            {dishes.map((dish, index) => {
              const cardVariant = index % 3 === 0 ? 'wide' : index % 3 === 1 ? 'tall' : 'wide-short'
              return (
                <article key={`${dish.name}-${index}`} className={`taste-card taste-card--${cardVariant}`}>
                  <div className="taste-card-image"><img src={getImage(dish.name)} alt={dish.name} loading="lazy" /></div>
                  <div className="taste-card-overlay">
                    <div className="taste-card-copy">
                      <h3 className="taste-card-name">{dish.name}</h3>
                      <p className="taste-card-desc">{dish.description || dish.desc || 'A local favourite to savour while exploring the country.'}</p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── PER-COUNTRY REGIONS ──────────────────────────────────────────
const DestinationTypeSection = ({ navigate, countrySlug, tours = [], countryName = '', isLoading = false }) => {
  const [destIdx, setDestIdx] = useState(0)
  const [visibleCount, setVisibleCount] = useState(6)

  // Real per-category tour counts for this country — recomputed whenever the tour data
  // changes, so the numbers grow automatically as tours are added.
  const destCounts = useMemo(() => {
    const counts = {}
    DESTINATION_TYPE_ITEMS.forEach(item => { counts[item.value] = 0 })
    const countryQuery = (countryName || '').trim().toLowerCase()
    ;(tours || []).forEach(tour => {
      if (!tour) return
      if (countryQuery) {
        const tourCountry = (tour.destinationCountry || tour.destination || '').trim().toLowerCase()
        if (!tourCountry || !tourCountry.includes(countryQuery)) return
      }
      const cat = normaliseDestCat(tour.category)
      if (cat && cat in counts) counts[cat] += 1
    })
    return counts
  }, [tours, countryName])

  // Subdomains have no /tours/all route — send users to the main site's tour listing,
  // pre-filtered to this country + category (local dev keeps the SPA navigation).
  const goToCategoryTours = (value) => {
    const params = new URLSearchParams({ category: value })
    if (countryName) params.set('country', countryName)
    const query = params.toString()
    const host = typeof window !== 'undefined' ? window.location.hostname : ''
    if (host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) {
      navigate(`/tours/all?${query}`)
    } else {
      window.location.href = `https://iforeveryoungtours.com/tours/all?${query}`
    }
  }

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisibleCount(2)
      else if (window.innerWidth < 1024) setVisibleCount(4)
      else setVisibleCount(6)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxDestIdx = Math.max(0, DESTINATION_TYPE_ITEMS.length - visibleCount)

  return (
    <section id="destination-type-section" style={{ background: '#f8fafc', padding: '36px 0 40px' }}>
      <style>{`
        .dest-type-header { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 16px; margin-bottom: 20px; }
        .dest-type-head-text { justify-self: center; min-width: 0; width: 100%; }
        .dest-nav-control { display: flex; gap: 8px; justify-self: end; flex-shrink: 0; }
        .dest-type-track { display: flex; gap: 12px; transition: transform 0.4s cubic-bezier(0.22,1,0.36,1); }
        .dest-type-card {
          flex: 0 0 calc((100% - 5 * 12px) / 6);
          background: white;
          border: 1px solid #e8edf2;
          border-radius: 14px;
          box-shadow: 0 1px 3px rgba(15,23,42,0.06), 0 4px 16px rgba(15,23,42,0.07);
          padding: 16px 10px 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-align: center;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .dest-type-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(15,23,42,0.13), 0 2px 6px rgba(15,23,42,0.06);
          border-color: #c8d4e0;
        }
        .dest-nav-icon-btn {
          width: 36px; height: 36px;
          border-radius: 9999px;
          border: 1.5px solid #cbd5e1;
          background: white;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: #0c1f32;
          box-shadow: 0 2px 8px rgba(15,23,42,0.08);
          transition: background 0.15s, border-color 0.15s, box-shadow 0.15s;
          flex-shrink: 0;
        }
        .dest-nav-icon-btn:hover:not(:disabled) { background: #f0f9ff; border-color: #7dd3fc; box-shadow: 0 4px 12px rgba(14,165,233,0.15); }
        .dest-nav-icon-btn:disabled { opacity: 0.35; cursor: not-allowed; }

        /* Center header text across the full container; position nav controls to the right on desktop */
        .dest-type-header { position: relative; display: block; margin-bottom: 32px; }
        .dest-type-head-text { margin: 0 auto; max-width: 720px; text-align: center; padding: 0 48px; }
        .dest-nav-control { position: absolute; right: 24px; top: 50%; transform: translateY(-50%); display: flex; gap: 8px; }
        @media (max-width: 640px) {
          .dest-type-header { position: static; display: block; }
          .dest-type-head-text { padding: 0 24px; }
          .dest-nav-control { position: static; transform: none; justify-content: center; margin-top: 12px; }
        }
        @media (max-width: 1023px) { .dest-type-card { flex: 0 0 calc((100% - 3 * 12px) / 4) !important; } }
        @media (max-width: 639px)  { .dest-type-card { flex: 0 0 calc((100% - 12px) / 2) !important; } }

        /* Destination features grid and cards */
        .dest-features-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin-top: 8px; }
        .dest-feature-card { display: flex; align-items: center; gap: 12px; padding: 14px 12px; border: 1px solid rgba(255,255,255,0.18); border-radius: 16px; background: rgba(255,255,255,0.08); box-shadow: 0 10px 24px rgba(0,0,0,0.08); color: #0c1f32; transition: transform 180ms ease, box-shadow 180ms ease; }
        .dest-feature-card:hover { transform: translateY(-6px); box-shadow: 0 12px 30px rgba(12,31,50,0.12); }
        .dest-feature-card .icon { width: 44px; height: 44px; min-width: 44px; min-height: 44px; aspect-ratio: 1 / 1; display: flex; align-items: center; justify-content: center; color: #0c1f32; background: rgba(255,255,255,0.9); border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; flex-shrink: 0; }
        .dest-feature-card .icon svg { width: 20px; height: 20px; }

        @media (max-width: 1024px) {
          .dest-features-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 640px) {
          .dest-features-grid { grid-template-columns: repeat(1, minmax(0, 1fr)); }
          .dest-feature-card { padding: 12px 10px; gap: 10px; }
          .dest-feature-card .icon { width: 32px; height: 32px; min-width: 32px; min-height: 32px; aspect-ratio: 1 / 1; }

          /* Ensure header stacks and nav buttons center */
          .dest-type-header { grid-template-columns: 1fr; text-align: center; }
          .dest-nav-control { justify-self: center; margin-top: 12px; }
        }
      `}</style>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div className="dest-type-header">
          <div className="dest-type-head-text">
            <h2 className="country-section-title" style={{ textAlign: 'center', fontSize: 'clamp(2.05rem, 2.65vw, 2.8rem)' }}>Explore by Destination Type</h2>
            <p className="country-section-copy" style={{ maxWidth: '720px', margin: '10px auto 0', textAlign: 'center' }}>Find your perfect travel style from our curated categories.</p>
          </div>
          <div className="dest-nav-control">
            <button
              className="dest-nav-icon-btn"
              onClick={() => setDestIdx(i => Math.max(0, i - 1))}
              disabled={destIdx === 0}
              aria-label="Previous destination type"
            ><ChevronLeft size={16} /></button>
            <button
              className="dest-nav-icon-btn"
              onClick={() => setDestIdx(i => Math.min(maxDestIdx, i + 1))}
              disabled={destIdx >= maxDestIdx}
              aria-label="Next destination type"
            ><ChevronRight size={16} /></button>
          </div>
        </div>

        <div style={{ overflow: 'hidden', padding: '8px 4px 12px', margin: '0 -4px' }}>
          <div
            className="dest-type-track"
            style={{ transform: `translateX(calc(-${destIdx} * (calc((100% - ${visibleCount - 1} * 12px) / ${visibleCount}) + 12px)))` }}
          >
            {DESTINATION_TYPE_ITEMS.map((item, index) => {
              const Icon = DESTINATION_ICON_MAP[item.icon] || HiMap
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    navigate(`/subdomains/country/${countrySlug}/destinations?category=${encodeURIComponent(item.value)}`)
                  }}
                  className="dest-type-card"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                    color: 'white',
                    border: 'none',
                    boxShadow: '0 6px 18px rgba(12,31,50,0.06)',
                  }}
                >
                  <div style={{
                    width: '72px', height: '72px', borderRadius: '18px',
                    background: 'rgba(255,255,255,0.16)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white',
                    flexShrink: 0,
                    border: '1px solid rgba(255,255,255,0.28)',
                  }}>
                    <Icon size={38} />
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 800, color: 'white', lineHeight: 1.3 }}>{item.title}</div>
                  <div style={{ fontFamily: FONT, fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.95)', letterSpacing: '0.03em' }}>
                  {isLoading ? '…' : `${destCounts[item.value] || 0} ${destCounts[item.value] === 1 ? 'destination' : 'destinations'}`}
                </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="dest-features-grid">
          {DESTINATION_FEATURES.map((feature) => {
            const featureIconMap = {
              HiUserCircle,
              HiGlobeAlt,
              HiShieldCheck,
              HiPhone,
              GiEarthAfricaEurope,
            }
            const Icon = featureIconMap[feature.icon] || HiMap
            return (
              <div key={feature.title} className="dest-feature-card">
                <div className="icon">
                  <Icon size={20} />
                </div>
                <div>
                  <div style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 800, color: '#0c1f32', marginBottom: '4px' }}>{feature.title}</div>
                  <div style={{ fontFamily: FONT, fontSize: '0.82rem', color: 'rgba(12,31,50,0.85)', lineHeight: 1.6 }}>{feature.desc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const COUNTRY_REGIONS = {
  'visit-jor': [
    { name: 'Amman', img: '/images/W Amman.jpg', desc: 'Jordan\'s welcoming capital, where Roman ruins, lively cafés, art galleries, and traditional markets meet a modern creative scene.' },
    { name: 'Petra', img: '/images/Mövenpick Resort Petra.jpg', desc: 'The rose-red Nabataean city carved into sandstone cliffs, with the Siq, Treasury, Monastery, and unforgettable mountain trails.' },
    { name: 'Wadi Rum', img: '/images/sahara.jpg', desc: 'A vast desert of red sand and sculpted granite, explored by 4x4, camel, or starlit camp beneath exceptionally clear skies.' },
    { name: 'Dead Sea', img: '/images/Kempinski Hotel Ishtar Dead Sea.jpg', desc: 'The lowest point on Earth, known for buoyant saltwater, mineral mud, warm resorts, and wide views across the Jordan Valley.' },
    { name: 'Aqaba', img: '/images/pacific coast.jpg', desc: 'Jordan\'s Red Sea gateway with coral reefs, warm water, seafood, and relaxed coastal access to the Gulf of Aqaba.' },
  ],
  'visit-rw': [
    { name: 'Kigali', img: '/images/Rwanda.jpg', desc: 'The vibrant capital — one of Africa\'s cleanest cities, with world-class restaurants, museums, and the powerful Kigali Genocide Memorial.' },
    { name: 'Volcanoes', img: '/images/Rwanda.jpg', desc: 'Home to Volcanoes National Park — the gateway to mountain gorilla trekking and the Virunga volcanic chain.' },
    { name: 'Akagera', img: '/images/Rwanda.jpg', desc: 'Rwanda\'s only savanna park — Big Five safaris, hippo-filled lakes, and dramatic landscapes bordering Tanzania.' },
    { name: 'Nyungwe', img: '/images/Rwanda.jpg', desc: 'Ancient montane rainforest — chimpanzee trekking, canopy walks, and over 300 bird species in pristine wilderness.' },
    { name: 'Lake Kivu', img: '/images/Rwanda.jpg', desc: 'Stunning freshwater lake on the Congo border — kayaking, island hopping, and lakeside resorts in a breathtaking setting.' },
  ],
  'visit-ke': [
    { name: 'Nairobi', img: '/images/Kenya.jpg', desc: 'The vibrant capital — safari gateway, world-class dining, and the only national park within a major city.' },
    { name: 'Maasai Mara', img: '/images/Kenya.jpg', desc: 'Kenya\'s most iconic reserve — home to the Great Migration and the Big Five year-round.' },
    { name: 'Amboseli', img: '/images/Kenya.jpg', desc: 'Iconic Kilimanjaro views framing vast elephant herds — one of Africa\'s most photographed landscapes.' },
    { name: 'Diani Coast', img: '/images/Kenya.jpg', desc: 'Pristine Indian Ocean beaches — snorkeling, diving, and luxury beach resorts south of Mombasa.' },
    { name: 'Samburu', img: '/images/Kenya.jpg', desc: 'Remote northern frontier — rare species like Grevy\'s zebra, reticulated giraffe, and Somali ostrich.' },
  ],
  'visit-tz': [
    { name: 'Serengeti', img: '/images/Tanzania.jpg', desc: 'The world\'s greatest wildlife spectacle — endless plains, the Big Five, and the annual Great Migration.' },
    { name: 'Zanzibar', img: '/images/Tanzania.jpg', desc: 'Spice island paradise — turquoise waters, coral reefs, and the UNESCO-listed Stone Town.' },
    { name: 'Kilimanjaro', img: '/images/Tanzania.jpg', desc: 'Africa\'s highest peak at 5,895m — a bucket-list climb through five distinct ecological zones.' },
    { name: 'Ngorongoro', img: '/images/Tanzania.jpg', desc: 'The world\'s largest intact volcanic caldera — a natural enclosure sheltering 30,000+ animals.' },
    { name: 'Selous', img: '/images/Tanzania.jpg', desc: 'Africa\'s largest game reserve — remote, wild, and home to more elephants than anywhere on the continent.' },
  ],
  'visit-gh': [
    { name: 'Accra', img: '/images/Ghana.jpg', desc: 'Dynamic capital city — Afrobeats culture, vibrant markets, art galleries, and incredible street food.' },
    { name: 'Cape Coast', img: '/images/Ghana.jpg', desc: 'UNESCO Heritage coastline — historic slave castles, Kakum canopy walk, and pristine beaches.' },
    { name: 'Kumasi', img: '/images/Ghana.jpg', desc: 'Heart of the Ashanti Kingdom — traditional crafts, kente weaving, and the Kejetia Market.' },
    { name: 'Volta Region', img: '/images/Ghana.jpg', desc: 'Breathtaking landscapes — waterfalls, Lake Volta, and the Wli Falls, Ghana\'s highest waterfall.' },
    { name: 'Northern Ghana', img: '/images/Ghana.jpg', desc: 'Mole National Park, mud-brick mosques, and the ancient Larabanga Mosque — Ghana\'s oldest.' },
  ],
  'visit-za': [
    { name: 'Cape Town', img: '/images/Southafrica.jpg', desc: 'One of the world\'s most beautiful cities — Table Mountain, Boulders Beach penguins, and the Cape Winelands.' },
    { name: 'Kruger', img: '/images/Southafrica.jpg', desc: 'Africa\'s premier safari destination — 20,000 sq km of Big Five wilderness.' },
    { name: 'Garden Route', img: '/images/Southafrica.jpg', desc: 'South Africa\'s most scenic coastal drive — forests, lagoons, whale watching, and charming towns.' },
    { name: 'Johannesburg', img: '/images/Southafrica.jpg', desc: 'The economic powerhouse — Soweto, Apartheid Museum, and a world-class food and arts scene.' },
    { name: 'Drakensberg', img: '/images/Southafrica.jpg', desc: 'The Dragon Mountains — spectacular hiking, ancient San rock art, and breathtaking amphitheatre views.' },
  ],
  'visit-ma': [
    { name: 'Marrakech', img: '/images/Morroco.jpg', desc: 'The Red City — legendary Jemaa el-Fna square, labyrinthine souks, and stunning riads.' },
    { name: 'Fes', img: '/images/Morroco.jpg', desc: 'The world\'s largest car-free urban area — medieval alleyways, famous tanneries, and historic madrasas.' },
    { name: 'Sahara Desert', img: '/images/Morroco.jpg', desc: 'Golden dunes of Erg Chebbi — camel treks, desert camps, and unforgettable Saharan sunrises.' },
    { name: 'Chefchaouen', img: '/images/Morroco.jpg', desc: 'The legendary Blue City — a dreamlike medina painted in shades of blue in the Rif Mountains.' },
    { name: 'Essaouira', img: '/images/Morroco.jpg', desc: 'Windswept Atlantic coastal city — Portuguese ramparts, vibrant arts scene, and fresh seafood.' },
  ],
  'visit-ca': [
    { name: 'Montreal', img: '/images/Montreal.jpg', desc: 'Canada\'s vibrant French-speaking metropolis — historic Old Montreal, world-class dining, and festivals year-round.' },
    { name: 'Quebec City', img: '/images/Quebec City.jpg', desc: 'A UNESCO-listed walled city — cobblestone streets, chateau-style hotels, and heritage charm straight out of Europe.' },
    { name: 'Ottawa', img: '/images/Ottawa.jpg', desc: 'Canada\'s capital — Parliament Hill, Rideau Canal, museums, and the perfect introduction to national culture.' },
    { name: 'Laurentians', img: '/images/Laurentians.jpg', desc: 'A short bus drive from the city — lakes, mountain views, and outdoor adventure in every season.' },
    { name: 'Eastern Townships', img: '/images/Eastern Townships.jpg', desc: 'Scenic villages, vineyards and foodie towns — ideal for relaxed road trips and fall colour tours.' },
  ],
  'visit-us': [
    { name: 'New York City', img: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80', desc: 'The city that never sleeps — Times Square, Broadway, iconic skyline views, and neighbourhoods that define American culture.' },
    { name: 'Grand Canyon', img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80', desc: 'One of the world\'s greatest natural wonders — dramatic canyons, sunrise viewpoints, and unforgettable road-trip scenery.' },
    { name: 'Yellowstone', img: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80', desc: 'America\'s first national park — geysers, hot springs, wildlife, and vast high-country landscapes.' },
    { name: 'New Orleans', img: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=800&q=80', desc: 'Music, Mardi Gras, Creole cuisine, and a soulful atmosphere you can feel on every street corner.' },
    { name: 'San Francisco', img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80', desc: 'Golden Gate views, historic trams, vibrant neighborhoods, and Pacific coast road trip departures.' },
  ],
  'visit-ug': [
    { name: 'Bwindi', img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'Impenetrable Forest — home to almost half the world\'s remaining mountain gorillas.' },
    { name: 'Jinja', img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'Source of the Nile — world-class white-water rafting, kayaking, and bungee jumping.' },
    { name: 'Queen Elizabeth', img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'Famous for tree-climbing lions and massive hippo pods along the Kazinga Channel.' },
    { name: 'Kibale Forest', img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'The world\'s best place to trek chimpanzees — 13 primate species in tropical paradise.' },
    { name: 'Kampala', img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'Uganda\'s vibrant capital — seven hills, bustling markets, and a thriving food and nightlife scene.' },
  ],
  'visit-ng': [
    { name: 'Lagos', img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'Africa\'s largest city — relentless energy, world-class restaurants, beaches, art, and nightlife.' },
    { name: 'Abuja', img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'The planned capital — striking modernist architecture, the National Mosque, and Aso Rock.' },
    { name: 'Calabar', img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'Host of West Africa\'s biggest street party — the Calabar Festival every December.' },
    { name: 'Yankari', img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'Nigeria\'s premier safari park — elephants, baboons, and warm natural spring pools.' },
    { name: 'Benin City', img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'Ancient Benin Kingdom — world-famous bronze sculptures and a rich royal heritage.' },
  ],
  'visit-eg': [
    { name: 'Cairo', img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'The City of a Thousand Minarets — the Pyramids of Giza, Egyptian Museum, and Khan el-Khalili bazaar.' },
    { name: 'Luxor', img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'The world\'s greatest open-air museum — Karnak, Valley of the Kings, and Hatshepsut\'s temple.' },
    { name: 'Aswan', img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'Nubian culture, Abu Simbel temples, and the High Dam on the banks of the Nile.' },
    { name: 'Red Sea Coast', img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'Hurghada and Sharm el-Sheikh — world-class coral reefs, crystal waters, and luxury beach resorts.' },
    { name: 'Alexandria', img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'The Mediterranean jewel — ancient library, Catacombs of Kom el Shoqafa, and Qaitbay Citadel.' },
  ],
}

// ── PER-COUNTRY CULTURE ───────────────────────────────────────────
const COUNTRY_CULTURE = {
  'visit-jor': {
    overview: 'Jordanian culture is deeply shaped by its geographical position between desert, mountain, and river valley, creating a heritage that unites Nabataean history, Arab traditions, Bedouin hospitality, and modern urban life. Hospitality is not just a custom here — it is a social value, and a shared cup of coffee, a meal, or a conversation often becomes the first bridge between visitors and locals. The country\'s cultural identity is rooted in respect for elders, generosity to guests, and a strong sense of place that still links ancient cities like Petra to contemporary Amman life.',
    items: [
      { emoji: '🏛️', title: 'Nabataean Heritage', desc: 'Petra and nearby archaeological sites preserve the sophisticated engineering, trade networks, and artistic traditions of the Nabataeans, whose cities transformed the desert into a thriving crossroads of commerce and culture. Their carved facades, water systems, and urban planning still shape the image of Jordan as a land of ancient innovation and resilience. Visiting Petra is not only seeing stonework; it is stepping into one of the great cultural capitals of the ancient world.' },
      { emoji: '☕', title: 'Arabic Coffee', desc: 'Arabic coffee, or qahwa, is more than a drink in Jordan — it is a ritual of welcome, trust, and hospitality. It is traditionally brewed with cardamom, served in small cups, and offered alongside dates or sweets to guests in homes, shops, and desert camps. This simple act reflects the deeper Jordanian value of making others feel seen, respected, and cared for from the very first moment of arrival.' },
      { emoji: '🐪', title: 'Bedouin Traditions', desc: 'Bedouin communities have shaped Jordan\'s understanding of the desert, identity, and collective memory for centuries. Their music, poetry, storytelling, weaving, and navigational knowledge remain living traditions, especially around Wadi Rum and the eastern desert. A Bedouin camp experience reveals a culture built on generosity, simplicity, and an intimate understanding of land, weather, and community that still feels remarkably alive today.' },
      { emoji: '🧿', title: 'Jordanian Craft', desc: 'Jordanian crafting traditions span embroidery, ceramics, glasswork, mosaics, and olive-wood carving, each reflecting regional styles passed down through families and villages. These crafts connect contemporary makers with deeper histories of trade, faith, and artistic expression across the Levant. In markets and artisan workshops, visitors can see how heritage is preserved not as a relic, but as a living practice that continues to inspire modern design, goods, and neighbourhood culture.' },
    ],
  },
  'visit-rw': {
    overview: 'Rwanda\'s culture is defined by unity, resilience, and a deep respect for community, shaped by a long history of social organisation and the extraordinary strength of the country\'s post-1994 renewal. The phrase "Ndi Umunyarwanda" captures the national idea that identity is shared and collective, encouraging Rwandans to move forward together while honouring memory, dignity, and progress. This cultural ethos is visible in everything from village life and national festivals to the way public institutions, education, and local traditions continue to support healing and national pride.',
    items: [
      { emoji: '🥁', title: 'Intore Dance', desc: 'Intore dance is one of Rwanda\'s most expressive cultural traditions, combining drumming, precise choreography, and striking athletic movement to celebrate courage, discipline, and heritage. Traditionally performed at ceremonies, national celebrations, and cultural events, it reflects both the pride of the royal past and the unity of modern Rwanda. Watching the energy of the dancers is to understand how movement, music, and memory remain central to Rwandan identity.' },
      { emoji: '🧺', title: 'Imigongo Art', desc: 'Imigongo is a uniquely Rwandan visual art form made from cow dung, ash, and natural pigments, arranged into geometric patterns that are both symbolic and deeply rooted in local storytelling. Once associated with traditional homes and ceremonial spaces, the art has been revived and celebrated on the international stage as a powerful expression of cultural continuity. It speaks to how Rwanda preserves memory through craftsmanship, turning everyday materials into enduring expressions of identity and ingenuity.' },
      { emoji: '🌿', title: 'Umuganda', desc: 'Umuganda is one of Rwanda\'s most distinctive civic traditions — a monthly day of community service where neighbours work together on clean-up, construction, and neighbourhood improvement. More than a practical task, it is a visible demonstration of national responsibility, collective discipline, and social trust. The tradition shows how Rwanda integrates culture with governance, turning everyday cooperation into a foundation for a cleaner, stronger, and more united society.' },
      { emoji: '🎋', title: 'Umuganura', desc: 'Umuganura, Rwanda\'s national harvest festival, is a joyful celebration of gratitude, abundance, and community ties. Families gather to honour the year\'s harvest, share food, celebrate local customs, and reflect on the values of discipline, stewardship, and togetherness. It is a vivid reminder that Rwanda\'s culture is not only about heritage; it is also about living in harmony with land, family, and future generations.' },
    ],
  },
  'visit-ke': {
    overview: 'Kenya is a mosaic of over 40 ethnic groups, each with distinct languages, traditions, and ceremonies. From the iconic Maasai warriors to the Swahili coastal culture, Kenya\'s diversity is its greatest strength.',
    items: [
      { emoji: '🦁', title: 'Maasai Warriors', desc: 'The iconic Maasai people — known for their distinctive red shukas, beadwork, and the adumu jumping dance performed at ceremonies.' },
      { emoji: '🎵', title: 'Benga Music', desc: 'Kenya\'s signature music genre — a fusion of traditional Luo rhythms with electric guitar, born in the 1960s and still thriving today.' },
      { emoji: '🏺', title: 'Swahili Culture', desc: 'The coastal Swahili civilization blends African, Arab, and Indian influences — visible in architecture, cuisine, and the Kiswahili language.' },
      { emoji: '🎭', title: 'Lamu Festival', desc: 'Annual cultural festival on Lamu Island celebrating Swahili heritage through dhow races, poetry, and traditional music.' },
    ],
  },
  'visit-tz': {
    overview: 'Tanzania is home to over 120 ethnic groups united by Kiswahili — one of Africa\'s great lingua francas. From the Maasai of the northern plains to the Chagga of Kilimanjaro and the Swahili of Zanzibar, culture runs deep.',
    items: [
      { emoji: '🌺', title: 'Zanzibar Spice Culture', desc: 'The Spice Island\'s history as a trading hub created a unique blend of African, Arab, Indian, and Portuguese influences.' },
      { emoji: '🥁', title: 'Taarab Music', desc: 'Zanzibar\'s signature music — a hypnotic blend of Arabic, Indian, and African rhythms performed at weddings and celebrations.' },
      { emoji: '🦒', title: 'Maasai Heritage', desc: 'Northern Tanzania\'s Maasai communities maintain ancient pastoral traditions alongside modern life near the Serengeti.' },
      { emoji: '🎨', title: 'Tingatinga Art', desc: 'Tanzania\'s iconic painting style — bold, colorful depictions of African wildlife and village life originating in Dar es Salaam.' },
    ],
  },
  'visit-gh': {
    overview: 'Ghana is the cultural heartbeat of West Africa — birthplace of Afrobeats, home of the Ashanti Kingdom, and a beacon of Pan-African identity. The warmth of Ghanaian hospitality is legendary across the continent.',
    items: [
      { emoji: '👑', title: 'Ashanti Kingdom', desc: 'One of Africa\'s most powerful historic kingdoms — the Golden Stool, kente cloth, and royal traditions still alive today in Kumasi.' },
      { emoji: '🎵', title: 'Highlife & Afrobeats', desc: 'Ghana is the birthplace of Highlife music and a major force in the global Afrobeats movement — music is everywhere.' },
      { emoji: '🧵', title: 'Kente Weaving', desc: 'The iconic hand-woven kente cloth — each pattern carries meaning and is worn at celebrations, funerals, and royal ceremonies.' },
      { emoji: '🎭', title: 'Homowo Festival', desc: 'The Ga people\'s harvest festival — "hooting at hunger" — celebrated with traditional foods, drumming, and ancestral rites.' },
    ],
  },
  'visit-za': {
    overview: 'South Africa\'s Rainbow Nation identity reflects 11 official languages and a rich tapestry of Zulu, Xhosa, Sotho, Afrikaner, Cape Malay, and many other cultures — all shaped by a complex and powerful history.',
    items: [
      { emoji: '🌈', title: 'Rainbow Nation', desc: 'Archbishop Desmond Tutu\'s term for post-apartheid South Africa — a nation celebrating diversity, reconciliation, and shared humanity.' },
      { emoji: '🥁', title: 'Zulu Culture', desc: 'The Zulu nation — South Africa\'s largest ethnic group — known for their warrior history, beadwork, and the Reed Dance ceremony.' },
      { emoji: '🍷', title: 'Cape Malay Heritage', desc: 'Cape Town\'s Cape Malay community brought spices, architecture, and cuisine that define the city\'s unique cultural identity.' },
      { emoji: '🎵', title: 'Kwaito & Amapiano', desc: 'South Africa gave the world Kwaito and Amapiano — two of the most influential African music genres of the modern era.' },
    ],
  },
  'visit-ma': {
    overview: 'Morocco sits at the crossroads of Africa, Arabia, and Europe — a civilization shaped by Berber, Arab, Andalusian, and French influences over millennia. Hospitality, craftsmanship, and spiritual life define Moroccan culture.',
    items: [
      { emoji: '🫖', title: 'Mint Tea Ceremony', desc: 'Moroccan mint tea is more than a drink — it\'s a ritual of hospitality poured three times with theatrical flair.' },
      { emoji: '🏺', title: 'Zellige Tilework', desc: 'Intricate hand-cut mosaic tiles found in every mosque, palace, and riad — a 1,000-year-old Moroccan art form.' },
      { emoji: '🎵', title: 'Gnawa Music', desc: 'Ancient spiritual music of sub-Saharan origin — hypnotic rhythms used in healing ceremonies and now celebrated at the Essaouira Festival.' },
      { emoji: '🐪', title: 'Berber Heritage', desc: 'The indigenous Amazigh (Berber) people have shaped North African culture for over 10,000 years — their language and traditions are experiencing a proud revival.' },
    ],
  },
  'visit-ca': {
    overview: 'Canada\'s culture is a layered story of Indigenous heritage, French and British traditions, immigrant communities, and distinctive regional identities. In Quebec, that heritage is particularly vivid — shaped by the language, food, and rhythms of everyday life that make the province feel both deeply rooted and distinctly cosmopolitan. From public festivals and street cafés to old stone neighborhoods and family traditions, Canadian culture is best understood as a welcoming mosaic where local pride and multicultural exchange coexist beautifully.',
    items: [
      { title: 'Francophone Flair', desc: 'French is not just a language in Quebec; it is part of the province\'s identity, shaping the way people greet each other, celebrate, dine, and inhabit the city. The atmosphere of Montréal and Québec City is filled with café culture, sidewalk conversations, and a sense of joie de vivre that feels distinctly European yet unmistakably local. This Francophone heritage gives the region its warm, expressive rhythm and social elegance.' },
      { title: 'Festival City', desc: 'Montreal is known for the sheer scale and creativity of its festivals, which turn the city into a year-round cultural stage. From jazz and comedy to electronic music, film, and visual arts, these events bring together residents and visitors in a shared public celebration of creativity. The festival culture is part of daily life here, making culture feel open, social, and deeply inclusive.' },
      { title: 'Heritage Architecture', desc: 'Québec City’s historic core is one of North America\'s most atmospheric urban spaces, with stone walls, elegant churches, cobbled streets, and architecture that feels lifted from old Europe. The city\'s heritage reflects centuries of military strategy, colonial ambition, and urban refinement, while still feeling alive and contemporary. Walking the old quarter is a full sensory experience — a history lesson told through texture, atmosphere, and layered design.' },
      { title: 'Sugar Shack Season', desc: 'The cabane à sucre tradition is one of the most beloved expressions of Québec culture, especially in spring. Families and friends gather for maple treats, hearty meals, music, and storytelling in settings that feel both rustic and festive. Beyond the food itself, the tradition celebrates generosity, seasonal rhythm, and the pleasure of gathering around a shared table — a very Canadian and very Québécois form of hospitality.' },
    ],
  },
  'visit-us': {
    overview: 'The United States is a cultural mosaic shaped by migration, regional identity, music, food, and public celebration. Every state offers a different version of the American story, from the jazz traditions of New Orleans and the creative energy of New York to the hospitality of the South and the outdoor culture of the West. American culture is defined not by one single tradition, but by a constant mix of languages, neighbourhoods, foods, and local rituals that make each place feel distinct while still connected to the broader national story.',
    items: [
      { title: 'Music Capitals', desc: 'American music has shaped global culture for generations, and no country has had such a powerful impact on world music scenes. Nashville turned country music into a national language of storytelling, New Orleans gave jazz its soul, Chicago defined blues, and New York became a powerhouse for hip-hop and experimental sounds. The result is a culture where music is inseparable from identity, nightlife, and community pride.' },
      { title: 'Iconic Cities', desc: 'The United States is defined by cities that each feel like their own universe. New York brings scale, ambition, and creative intensity; Los Angeles embodies entertainment and image-making; Chicago offers a deep-rooted cultural and architectural identity; and New Orleans carries a powerful mix of music, food, and history. These urban centers create a national culture that is layered, energetic, and constantly evolving.' },
      { title: 'Regional Traditions', desc: 'American identity is often strongest in its regional character — from Southern hospitality and barbecue culture to New England seafood traditions, Western ranching stories, and the distinctive urban pace of the Pacific Coast. These local customs give the country a kaleidoscopic cultural texture, where food, dialects, festivals, and everyday behavior vary dramatically from one place to another while remaining tied to a shared national fabric.' },
      { title: 'Festivals & Holidays', desc: 'From Mardi Gras and Fourth of July fireworks to state fairs, film festivals, and neighbourhood parades, American culture is deeply shaped by public celebration. These traditions bring people together across backgrounds, creating moments of collective joy, civic pride, and shared memory. They also show how the U.S. values community rituals as part of everyday life, turning dates on the calendar into cultural events with huge social meaning.' },
    ],
  },
  'visit-ug': {
    overview: 'Uganda\'s culture is as diverse as its landscapes — over 50 ethnic groups including the Baganda, Acholi, Banyankole, and Basoga each bring unique traditions, languages, and ceremonies to the Pearl of Africa.',
    items: [
      { emoji: '👑', title: 'Buganda Kingdom', desc: 'The Buganda Kingdom — Uganda\'s largest traditional kingdom — with the Kabaka (King) at its centre and the Kasubi Tombs as a UNESCO heritage site.' },
      { emoji: '🥁', title: 'Kiganda Music', desc: 'Traditional Kiganda music features the endingidi (tube fiddle), amadinda (xylophone), and engoma drums — performed at royal ceremonies.' },
      { emoji: '🎭', title: 'Imbalu Ceremony', desc: 'The Bagisu people\'s male initiation ceremony — a powerful rite of passage held every even year in the Mount Elgon region.' },
      { emoji: '🌿', title: 'Barkcloth Making', desc: 'Uganda\'s UNESCO-listed barkcloth tradition — cloth made from fig tree bark used in royal ceremonies and cultural dress.' },
    ],
  },
  'visit-ng': {
    overview: 'Nigeria is Africa\'s cultural superpower — with over 250 ethnic groups, the world\'s most-watched African film industry (Nollywood), and a music scene that has conquered the globe through Afrobeats.',
    items: [
      { emoji: '🎬', title: 'Nollywood', desc: 'The world\'s second-largest film industry by volume — Nigerian movies reach 500 million viewers across Africa and the diaspora.' },
      { emoji: '🎵', title: 'Afrobeats Global', desc: 'Nigeria is the undisputed home of Afrobeats — Burna Boy, Wizkid, Davido, and Tems have taken Nigerian music to every continent.' },
      { emoji: '🏺', title: 'Benin Bronzes', desc: 'The ancient Benin Kingdom\'s bronze sculptures are among the world\'s greatest art treasures — now being repatriated from European museums.' },
      { emoji: '🎭', title: 'Eyo Festival', desc: 'Lagos\'s iconic masquerade festival — white-robed Eyo masquerades parade through the city in a spectacular display of Yoruba heritage.' },
    ],
  },
  'visit-eg': {
    overview: 'Egypt is the cradle of one of humanity\'s greatest civilizations — 5,000 years of pharaonic history, Islamic architecture, Coptic Christianity, and a modern Arab identity all coexist along the banks of the Nile.',
    items: [
      { emoji: '🏛️', title: 'Pharaonic Legacy', desc: 'The pyramids, temples, and tombs of ancient Egypt represent one of humanity\'s greatest architectural and cultural achievements.' },
      { emoji: '🕌', title: 'Islamic Cairo', desc: 'The City of a Thousand Minarets — medieval mosques, madrasas, and the Al-Azhar University, one of the world\'s oldest.' },
      { emoji: '🎵', title: 'Om Kalthoum Legacy', desc: 'The legendary Egyptian singer Om Kalthoum remains the most beloved voice in Arab music history — her concerts drew millions.' },
      { emoji: '🎭', title: 'Whirling Dervishes', desc: 'The Sufi spiritual practice of Tanoura — spinning dancers in colourful skirts performing meditative whirling ceremonies in Cairo.' },
    ],
  },
}

// ── PER-COUNTRY FOOD & DRINK ──────────────────────────────────────────────
const COUNTRY_FOOD = {
  'visit-jor': {
    overview: 'Jordanian cuisine is generous, communal, and shaped by Levantine traditions. Fresh herbs, olive oil, grains, grilled meats, and slow-cooked dishes turn meals into an important part of Jordanian hospitality.',
    dishes: [
      { emoji: '🍗', name: 'Mansaf', desc: 'Jordan\'s signature dish of lamb, rice, and jameed yoghurt sauce, traditionally served communally on a large platter.' },
      { emoji: '🥙', name: 'Falafel & Hummus', desc: 'Crisp falafel and silky chickpea hummus are everyday favourites, especially at Amman\'s local breakfast spots.' },
      { emoji: '🍆', name: 'Maklouba', desc: 'A comforting layered dish of rice, vegetables, and meat turned upside down before serving.' },
      { emoji: '🥗', name: 'Fattoush', desc: 'A bright salad of seasonal vegetables, herbs, toasted bread, and sumac that balances rich Jordanian meals.' },
      { emoji: '🍵', name: 'Mint Tea', desc: 'Sweet tea with fresh mint is served throughout the country, from Amman cafés to Bedouin camps in Wadi Rum.' },
      { emoji: '🍮', name: 'Knafeh', desc: 'A warm Levantine dessert of crisp pastry, soft cheese, syrup, and pistachios, especially loved in Amman.' },
    ],
  },
  'visit-rw': {
    overview: 'Rwandan cuisine is hearty, fresh, and deeply rooted in the land. Meals centre on locally grown staples like beans, plantains, and sweet potatoes, complemented by grilled meats and Rwanda\'s world-famous specialty coffee.',
    dishes: [
      { emoji: '🫘', name: 'Isombe', desc: 'Cassava leaves cooked with eggplant, spinach, and peanuts — a rich, earthy Rwandan staple.' },
      { emoji: '🍢', name: 'Brochettes', desc: 'Grilled meat skewers — goat, beef, or pork — served at roadside stalls and restaurants across the country.' },
      { emoji: '🍌', name: 'Matoke', desc: 'Steamed green bananas — a filling staple served alongside beans, meat stews, and vegetable dishes.' },
      { emoji: '☕', name: 'Rwandan Coffee', desc: 'World-class single-origin specialty coffee grown on the volcanic slopes — among the finest beans on the planet.' },
      { emoji: '🍺', name: 'Urwagwa', desc: 'Traditional banana beer brewed from fermented bananas — a cultural staple at ceremonies and celebrations.' },
      { emoji: '🥜', name: 'Akabenz', desc: 'Roasted groundnuts sold by street vendors — the perfect snack while exploring Kigali\'s vibrant streets.' },
    ],
  },
  'visit-ke': {
    overview: 'Kenyan food reflects the country\'s diversity — from the coastal Swahili cuisine influenced by Arab and Indian traders to the hearty upcountry stews of the Kikuyu and the milk-and-blood diet of the Maasai.',
    dishes: [
      { emoji: '🥩', name: 'Nyama Choma', desc: 'Slow-roasted goat or beef — Kenya\'s national dish, best enjoyed with cold Tusker beer at a local joint.' },
      { emoji: '🌽', name: 'Ugali', desc: 'Stiff maize porridge — the cornerstone of Kenyan meals, eaten with sukuma wiki (kale) and stew.' },
      { emoji: '🍛', name: 'Pilau', desc: 'Fragrant spiced rice cooked with meat and whole spices — a Swahili coastal classic with Indian roots.' },
      { emoji: '🫘', name: 'Githeri', desc: 'Boiled maize and beans — a simple, nutritious dish eaten across Kenya at home and in local eateries.' },
      { emoji: '🥭', name: 'Tropical Fruits', desc: 'Mangoes, passion fruit, pineapple, and papaya — fresh, cheap, and abundant at every market.' },
      { emoji: '🍵', name: 'Chai', desc: 'Kenyan spiced milk tea — brewed strong with ginger and cardamom, served at every meal and roadside stop.' },
    ],
  },
  'visit-tz': {
    overview: 'Tanzanian cuisine blends African, Arab, Indian, and Portuguese influences — especially on Zanzibar, where centuries of spice trade created one of the world\'s most aromatic food cultures.',
    dishes: [
      { emoji: '🍢', name: 'Zanzibar Pizza', desc: 'A street food icon — thin dough folded around eggs, meat, and vegetables, cooked on a griddle at Forodhani Gardens.' },
      { emoji: '🍛', name: 'Pilau wa Zanzibar', desc: 'Zanzibar\'s legendary spiced rice — cooked with cloves, cinnamon, cardamom, and slow-braised meat.' },
      { emoji: '🥥', name: 'Urojo Soup', desc: 'Zanzibar mix — a tangy, coconut-based soup loaded with bhajias, potatoes, and mango chutney.' },
      { emoji: '🌽', name: 'Ugali na Samaki', desc: 'Maize porridge with fresh grilled fish — a staple along Tanzania\'s vast lake and ocean coastlines.' },
      { emoji: '🍌', name: 'Ndizi Nyama', desc: 'Plantains cooked with meat in a rich tomato and coconut sauce — a Tanzanian comfort food classic.' },
      { emoji: '🧃', name: 'Sugarcane Juice', desc: 'Freshly pressed sugarcane juice served ice-cold — the most refreshing drink on a hot Tanzanian afternoon.' },
    ],
  },
  'visit-gh': {
    overview: 'Ghanaian food is bold, flavourful, and deeply communal. Meals are built around starchy staples paired with rich soups and stews — and the food culture is inseparable from Ghanaian social life.',
    dishes: [
      { emoji: '🍲', name: 'Jollof Rice', desc: 'Ghana\'s legendary one-pot rice dish — smoky, spiced, and the centrepiece of every celebration. (Yes, Ghanaian Jollof wins.)' },
      { emoji: '🥜', name: 'Groundnut Soup', desc: 'Rich peanut-based soup with chicken or goat — served with fufu and eaten with your hands in true Ghanaian style.' },
      { emoji: '🍌', name: 'Kelewele', desc: 'Spiced fried plantains — a popular street snack seasoned with ginger, chilli, and spices.' },
      { emoji: '🐟', name: 'Grilled Tilapia', desc: 'Fresh tilapia grilled over charcoal and served with banku or kenkey — a staple along Ghana\'s coast and lakeside.' },
      { emoji: '🫓', name: 'Banku & Okro', desc: 'Fermented corn and cassava dough served with okra stew — a beloved Ghanaian combination.' },
      { emoji: '🍺', name: 'Club Beer', desc: 'Ghana\'s iconic lager — cold Club Beer is the social lubricant of choice at chop bars and beach spots.' },
    ],
  },
  'visit-za': {
    overview: 'South African cuisine is as diverse as its people — from Cape Malay curries and Zulu umngqusho to Afrikaner braai culture and world-class Winelands dining. It\'s one of the most exciting food destinations on the continent.',
    dishes: [
      { emoji: '🔥', name: 'Braai', desc: 'South Africa\'s sacred barbecue tradition — more than just grilling, it\'s a social institution that unites the Rainbow Nation.' },
      { emoji: '🌭', name: 'Boerewors', desc: 'Spiced farmer\'s sausage coiled on the braai — a South African icon made from beef and pork with coriander and spices.' },
      { emoji: '🥘', name: 'Bobotie', desc: 'Cape Malay spiced minced meat baked with an egg custard topping — South Africa\'s unofficial national dish.' },
      { emoji: '🍢', name: 'Biltong', desc: 'Air-dried cured meat — beef, game, or ostrich — the ultimate South African snack found in every home and shop.' },
      { emoji: '🍷', name: 'Cape Wines', desc: 'Stellenbosch, Franschhoek, and Paarl produce world-class Pinotage, Chenin Blanc, and Cabernet Sauvignon.' },
      { emoji: '🍮', name: 'Malva Pudding', desc: 'Sticky, sweet baked pudding soaked in cream sauce — the ultimate South African dessert comfort food.' },
    ],
  },
  'visit-ma': {
    overview: 'Moroccan cuisine is one of the world\'s great food traditions — a symphony of spices, slow cooking, and centuries of Berber, Arab, and Andalusian influence. Eating in Morocco is always an event.',
    dishes: [
      { emoji: '🫕', name: 'Tagine', desc: 'Slow-cooked stew in a conical clay pot — lamb with prunes, chicken with preserved lemon, or vegetable — always aromatic.' },
      { emoji: '🥘', name: 'Couscous', desc: 'Morocco\'s national dish — steamed semolina topped with vegetables and meat, traditionally served on Fridays.' },
      { emoji: '🥗', name: 'Pastilla', desc: 'A flaky pastry filled with pigeon or chicken, almonds, and spices — dusted with cinnamon and sugar. Sweet and savoury perfection.' },
      { emoji: '🍞', name: 'Msemen', desc: 'Flaky square flatbread cooked on a griddle — eaten for breakfast with argan oil honey and mint tea.' },
      { emoji: '🫖', name: 'Mint Tea', desc: 'Moroccan mint tea poured from height to create froth — a ritual of hospitality served three times at every visit.' },
      { emoji: '🍊', name: 'Fresh Orange Juice', desc: 'Freshly squeezed Moroccan oranges — sold for pennies at every market stall and the best juice you\'ll ever taste.' },
    ],
  },
  'visit-ca': {
    overview: 'Québec cuisine is a delicious mix of French-inspired classics and comforting Canadian comfort food — ideal for food-focused tours and winter flavours.',
    dishes: [
      { name: 'Poutine', desc: 'Fries topped with cheese curds and gravy — the iconic Quebec dish that\'s both hearty and addictive.' },
      { name: 'Montreal Smoked Meat', desc: 'Tender, peppery smoked brisket sliced thin and served on rye bread with mustard.' },
      { name: 'Tourtière', desc: 'A savory meat pie traditionally served at holiday tables — rich, spiced, and deeply comforting.' },
      { name: 'Maple Desserts', desc: 'Maple taffy, butter tarts, and syrup-glazed treats — the sweetest taste of Quebec.' },
      { name: 'Cheese & Charcuterie', desc: 'Local farmhouse cheeses paired with cured meats, artisanal breads, and ice cider from the Eastern Townships.' },
      { name: 'Coffee Culture', desc: 'Cafés in Montreal and Quebec City serve strong espresso, latte art, and people-watching on cobbled streets.' },
    ],
  },
  'visit-us': {
    overview: 'American cuisine is a bold mash-up of regional classics — from Southern barbecue and Tex-Mex to New England seafood and West Coast fusion.',
    dishes: [
      { emoji: '🍔', name: 'Classic Burger', desc: 'Juicy burgers with hand-cut fries — America\'s universally loved comfort food served in diners and fine restaurants alike.' },
      { emoji: '🥓', name: 'Barbecue', desc: 'Slow-smoked ribs, brisket, and pulled pork from Texas, Carolina, and Kansas City — each region has its own legendary style.' },
      { emoji: '🍕', name: 'New York Pizza', desc: 'Thin-crust slices folded in half and eaten on the go — a quintessential New York street food experience.' },
      { emoji: '🦞', name: 'Lobster Roll', desc: 'Fresh Atlantic lobster in buttered roll — the signature seafood dish of New England.' },
      { emoji: '🌮', name: 'Tex-Mex', desc: 'A festive blend of Mexican and American flavours — fajitas, enchiladas, and loaded nachos are essential road-trip fuel.' },
      { emoji: '🥧', name: 'Apple Pie', desc: 'A slice of Americana — warm, cinnamon-spiced, and often served with vanilla ice cream.' },
    ],
  },
  'visit-ug': {
    overview: 'Ugandan food is wholesome, filling, and deeply tied to the land. The fertile soil of the Pearl of Africa produces an abundance of matoke, groundnuts, and fresh fish from Lake Victoria and the Nile.',
    dishes: [
      { emoji: '🍌', name: 'Matoke', desc: 'Steamed green bananas — Uganda\'s most beloved staple, served with groundnut stew or meat sauce at every meal.' },
      { emoji: '🥜', name: 'Groundnut Stew', desc: 'Rich peanut-based stew with chicken, beef, or vegetables — poured over matoke or rice for a hearty Ugandan meal.' },
      { emoji: '🐟', name: 'Nile Perch', desc: 'Fresh Nile perch from Lake Victoria — grilled, fried, or stewed and served with posho and vegetables.' },
      { emoji: '🍢', name: 'Rolex', desc: 'Uganda\'s iconic street food — a chapati rolled around a fried egg omelette with vegetables. Cheap, delicious, everywhere.' },
      { emoji: '🍠', name: 'Posho', desc: 'Stiff maize porridge — the everyday staple eaten with beans, stew, or vegetables across Uganda.' },
      { emoji: '🍺', name: 'Waragi', desc: 'Uganda\'s traditional gin distilled from bananas or cassava — the local spirit of choice at celebrations.' },
    ],
  },
  'visit-ng': {
    overview: 'Nigerian cuisine is one of Africa\'s most diverse and flavourful — with over 250 ethnic groups each contributing unique dishes, spices, and cooking traditions. Nigerian food has gone global through the diaspora.',
    dishes: [
      { emoji: '🍲', name: 'Jollof Rice', desc: 'Nigeria\'s smoky, party-style Jollof — cooked over firewood for that signature bottom pot flavour. The original and the best.' },
      { emoji: '🥘', name: 'Egusi Soup', desc: 'Ground melon seed soup with leafy greens, palm oil, and assorted meats — eaten with pounded yam or eba.' },
      { emoji: '🍖', name: 'Suya', desc: 'Spiced grilled beef skewers coated in yaji spice mix — Nigeria\'s most beloved street food, eaten late at night.' },
      { emoji: '🫓', name: 'Pounded Yam & Egusi', desc: 'The ultimate Nigerian combination — smooth pounded yam with rich egusi soup, eaten with your hands.' },
      { emoji: '🐟', name: 'Pepper Soup', desc: 'Fiery, aromatic broth with fish, goat, or chicken — Nigeria\'s go-to remedy for everything from colds to hangovers.' },
      { emoji: '🥤', name: 'Chapman', desc: 'Nigeria\'s iconic cocktail — a mix of Fanta, Sprite, Angostura bitters, and cucumber. The drink of Lagos parties.' },
    ],
  },
  'visit-eg': {
    overview: 'Egyptian cuisine is one of the oldest in the world — shaped by 5,000 years of civilization along the Nile. Simple, nourishing, and deeply flavourful, Egyptian food is the soul food of the Arab world.',
    dishes: [
      { emoji: '🫘', name: 'Ful Medames', desc: 'Slow-cooked fava beans with olive oil, lemon, and cumin — Egypt\'s national breakfast eaten by everyone from farmers to presidents.' },
      { emoji: '🥙', name: 'Koshari', desc: 'Egypt\'s ultimate street food — rice, lentils, pasta, and chickpeas topped with spiced tomato sauce and crispy onions.' },
      { emoji: '🥙', name: 'Shawarma', desc: 'Slow-roasted meat shaved into flatbread with tahini and pickles — Cairo\'s most popular late-night street food.' },
      { emoji: '🍆', name: 'Moussaka', desc: 'Egyptian-style baked aubergine with spiced minced meat and tomato sauce — a hearty, comforting classic.' },
      { emoji: '🍵', name: 'Karkadeh', desc: 'Hibiscus flower tea served hot or cold — deep red, tart, and refreshing. Egypt\'s most beloved traditional drink.' },
      { emoji: '🍮', name: 'Om Ali', desc: 'Egypt\'s national dessert — a warm bread pudding with nuts, raisins, and cream. Named after a legendary Egyptian queen.' },
    ],
  },
}

// ── PER-COUNTRY CLIMATE ────────────────────────────────────────────────────
const COUNTRY_CLIMATE = {
  'visit-jor': {
    overview: 'Jordan has a dry Mediterranean climate. Spring and autumn are comfortable across Amman, Petra, and Wadi Rum, while summer is hot and winter can be cool with rain in the highlands.',
    seasons: [
      { name: 'Spring', months: 'Mar – May', emoji: '🌸', desc: 'Mild temperatures and wildflowers make this one of the best seasons for Petra, hiking, and desert landscapes.' },
      { name: 'Summer', months: 'Jun – Aug', emoji: '☀️', desc: 'Hot and very dry inland, though mornings and evenings in Wadi Rum and the highlands can be comfortable.' },
      { name: 'Autumn', months: 'Sep – Nov', emoji: '🍂', desc: 'Warm days and cooler nights create excellent conditions for cultural sites, walking tours, and the Dead Sea.' },
      { name: 'Winter', months: 'Dec – Feb', emoji: '🌧️', desc: 'Cooler and wetter in Amman and the north, with occasional snow at high elevations and mild conditions around Aqaba.' },
    ],
    tip: 'Bring sun protection and sturdy walking shoes for Petra and Wadi Rum. Layer up for cool desert nights and check conditions before winter hikes.',
  },
  'visit-rw': {
    overview: 'Rwanda enjoys a mild, temperate climate year-round thanks to its high altitude — temperatures rarely exceed 27°C or drop below 15°C. There are two rainy and two dry seasons.',
    seasons: [
      { name: 'Long Dry Season', months: 'Jun – Sep', emoji: '☀️', desc: 'Best time to visit. Clear skies, ideal for gorilla trekking, safaris, and hiking. Book permits months in advance.' },
      { name: 'Short Dry Season', months: 'Dec – Feb', emoji: '🌤️', desc: 'Another excellent window for wildlife and trekking. Slightly cooler nights in higher elevations.' },
      { name: 'Long Rains', months: 'Mar – May', emoji: '🌧️', desc: 'Heavy afternoon rains. Lush green landscapes. Lower tourist numbers and reduced permit prices.' },
      { name: 'Short Rains', months: 'Oct – Nov', emoji: '🌦️', desc: 'Light showers, mostly in the afternoon. Still a good time to visit with fewer crowds.' },
    ],
    tip: 'Pack layers — mornings and evenings in Volcanoes National Park can be cold (10–12°C). Always carry a light rain jacket.',
  },
  'visit-ke': {
    overview: 'Kenya has two main seasons — the long rains and the dry season. The climate varies dramatically by region, from the hot coast to the cool highlands and the arid north.',
    seasons: [
      { name: 'Peak Dry Season', months: 'Jul – Oct', emoji: '☀️', desc: 'Best for the Great Migration river crossings in the Maasai Mara. Hot and dry with excellent game viewing.' },
      { name: 'Cool Dry Season', months: 'Jan – Feb', emoji: '🌤️', desc: 'Warm and dry. Excellent wildlife viewing across all parks. Calving season in the Mara.' },
      { name: 'Long Rains', months: 'Apr – Jun', emoji: '🌧️', desc: 'Heavy rains, especially on the coast and highlands. Some roads become difficult. Lush and green.' },
      { name: 'Short Rains', months: 'Nov – Dec', emoji: '🌦️', desc: 'Short afternoon showers. Still good for wildlife. Wildebeest begin moving south from the Mara.' },
    ],
    tip: 'The Kenyan coast is hot year-round (28–34°C). The highlands around Nairobi are cooler (18–24°C). Always pack sunscreen and insect repellent.',
  },
  'visit-tz': {
    overview: 'Tanzania\'s climate varies by region — the Serengeti is warm and dry in peak season, Zanzibar is tropical year-round, and Kilimanjaro creates its own weather systems.',
    seasons: [
      { name: 'Peak Dry Season', months: 'Jun – Oct', emoji: '☀️', desc: 'Best for Serengeti safaris and Kilimanjaro climbs. Dry, warm, and excellent game viewing across all parks.' },
      { name: 'Short Dry Season', months: 'Jan – Feb', emoji: '🌤️', desc: 'Wildebeest calving season in the southern Serengeti. Hot and dry — great for photography.' },
      { name: 'Long Rains', months: 'Mar – May', emoji: '🌧️', desc: 'Heavy rains across most of Tanzania. Some lodges close. Zanzibar\'s southeast coast gets rough seas.' },
      { name: 'Short Rains', months: 'Nov – Dec', emoji: '🌦️', desc: 'Short rains, mostly in the afternoon. Zanzibar\'s northwest coast is calm and beautiful.' },
    ],
    tip: 'Zanzibar is warm year-round (25–32°C). Kilimanjaro summit temperatures can drop to -20°C — proper gear is essential.',
  },
  'visit-gh': {
    overview: 'Ghana has a tropical climate with two rainy seasons in the south and one in the north. The harmattan wind from the Sahara brings dry, dusty conditions from November to March.',
    seasons: [
      { name: 'Dry Season', months: 'Nov – Mar', emoji: '☀️', desc: 'Best time to visit. Hot and dry with the harmattan wind. Excellent for beaches, wildlife, and cultural festivals.' },
      { name: 'Minor Dry Season', months: 'Aug', emoji: '🌤️', desc: 'Brief dry spell between the two rainy seasons. Good for travel in the south.' },
      { name: 'Major Rains', months: 'Apr – Jul', emoji: '🌧️', desc: 'Heavy rains in the south. Lush green landscapes. Some roads in rural areas become difficult.' },
      { name: 'Minor Rains', months: 'Sep – Oct', emoji: '🌦️', desc: 'Lighter rains across the country. Still warm and manageable for travel.' },
    ],
    tip: 'Ghana is hot year-round (25–35°C). The harmattan season (Dec–Feb) brings dusty haze — pack lip balm and moisturiser.',
  },
  'visit-za': {
    overview: 'South Africa has diverse climates — Cape Town has a Mediterranean climate with wet winters, while Kruger and the northeast are hot and dry in winter (best for safaris) and wet in summer.',
    seasons: [
      { name: 'Winter / Safari Season', months: 'May – Sep', emoji: '☀️', desc: 'Best for Kruger safaris — dry, cool, and animals gather at waterholes. Cape Town gets rain but stays mild.' },
      { name: 'Cape Town Summer', months: 'Nov – Mar', emoji: '🌤️', desc: 'Hot, dry, and perfect for Cape Town, the Garden Route, and the Winelands. Kruger is green but game harder to spot.' },
      { name: 'Shoulder Season', months: 'Apr & Oct', emoji: '🌦️', desc: 'Excellent transitional months — fewer crowds, good prices, and pleasant temperatures across the country.' },
      { name: 'Cape Winter', months: 'Jun – Aug', emoji: '🌧️', desc: 'Cape Town\'s rainy season — dramatic storms, whale watching season, and cosy Winelands experiences.' },
    ],
    tip: 'South Africa spans multiple climate zones. Always pack layers — Cape Town evenings can be cold even in summer, while Kruger midday temperatures exceed 40°C in summer.',
  },
  'visit-ma': {
    overview: 'Morocco has three distinct climate zones — the Mediterranean coast, the Atlantic coast, and the Sahara interior. Spring and autumn are ideal for most destinations.',
    seasons: [
      { name: 'Spring', months: 'Mar – May', emoji: '🌸', desc: 'Best time to visit. Mild temperatures, wildflowers in the Atlas, and perfect conditions for desert and city exploration.' },
      { name: 'Autumn', months: 'Sep – Nov', emoji: '🍂', desc: 'Another excellent window — cooler than summer, warm desert nights, and the date harvest season in the south.' },
      { name: 'Summer', months: 'Jun – Aug', emoji: '🌡️', desc: 'Extremely hot inland (40°C+) and in the Sahara. Coastal cities like Essaouira and Agadir are cooler and breezy.' },
      { name: 'Winter', months: 'Dec – Feb', emoji: '❄️', desc: 'Cold in the Atlas Mountains (snow possible). Mild on the coast. Marrakech and Fes are cool but manageable.' },
    ],
    tip: 'The Sahara can reach 50°C in summer — visit between October and April. Always carry a scarf for dusty desert winds and cool evenings.',
  },
  'visit-ca': {
    overview: 'Southern Quebec has four distinct seasons — spring blossoms, warm summers, vibrant fall colours, and cold snow-filled winters perfect for festivals and skating.',
    seasons: [
      { name: 'Spring', months: 'Apr – Jun', emoji: '🌷', desc: 'Maple season and blooming parks. Cool mornings warm into pleasant afternoons — ideal for city walking tours and sugar shacks.' },
      { name: 'Summer', months: 'Jul – Aug', emoji: '☀️', desc: 'Warm and sunny with long days. Perfect for river cruises, festivals, and city patios in Montreal and Quebec City.' },
      { name: 'Fall', months: 'Sep – Oct', emoji: '🍁', desc: 'Canada\'s famous fall foliage peaks across hardwood forests — a highlight for bus tours and scenic drives.' },
      { name: 'Winter', months: 'Nov – Mar', emoji: '❄️', desc: 'Snowfall transforms the region into a winter wonderland — quaint holiday markets, skating on the Rideau Canal, and cosy inspired dining.' },
    ],
    tip: 'Pack layers year-round — Quebec weather can change quickly. Winter visitors should bring warm boots, a parka, and waterproof gloves for outdoor walking tours.',
  },
  'visit-us': {
    overview: 'The United States covers every climate from snowy Alaska to sunny Florida, but the best travel windows are spring and fall for cross-country exploration.',
    seasons: [
      { name: 'Spring', months: 'Apr – Jun', emoji: '🌸', desc: 'Blossoms, comfortable temperatures, and ideal conditions for city sightseeing and national parks from California to the Northeast.' },
      { name: 'Summer', months: 'Jul – Aug', emoji: '☀️', desc: 'Peak travel season with warm beaches, busy cities, and perfect national park weather in the northern states.' },
      { name: 'Fall', months: 'Sep – Oct', emoji: '🍂', desc: 'Fall foliage in the Northeast, mild desert temperatures in the Southwest, and excellent road-trip driving conditions.' },
      { name: 'Winter', months: 'Nov – Mar', emoji: '❄️', desc: 'Ski season in the Rockies and Northeast, mild coastal weather in the South, and lower crowds in many cities.' },
    ],
    tip: 'Plan travel by region — the U.S. spans six time zones and dramatically different weather zones. Pack layers and check local forecasts before departure.',
  },
  'visit-ug': {
    overview: 'Uganda has a relatively stable tropical climate year-round, moderated by its high altitude. Two dry seasons offer the best conditions for gorilla trekking and wildlife viewing.',
    seasons: [
      { name: 'Long Dry Season', months: 'Jun – Sep', emoji: '☀️', desc: 'Best for gorilla trekking in Bwindi and Mgahinga. Dry trails, clear skies, and excellent wildlife viewing.' },
      { name: 'Short Dry Season', months: 'Dec – Feb', emoji: '🌤️', desc: 'Another good window for trekking and safaris. Slightly cooler and less humid than the long dry season.' },
      { name: 'Long Rains', months: 'Mar – May', emoji: '🌧️', desc: 'Heavy rains make some trails muddy. Lush and green. Fewer tourists and lower permit prices.' },
      { name: 'Short Rains', months: 'Oct – Nov', emoji: '🌦️', desc: 'Light afternoon showers. Still possible to trek but trails can be slippery in the forest.' },
    ],
    tip: 'Bwindi Impenetrable Forest is cool and misty year-round (7–20°C). Always pack waterproof boots, rain gear, and warm layers for gorilla trekking.',
  },
  'visit-ng': {
    overview: 'Nigeria has a tropical climate with distinct wet and dry seasons. The south is humid and rainy, while the north is drier and hotter. The harmattan wind brings dusty, dry conditions from November to February.',
    seasons: [
      { name: 'Dry Season', months: 'Nov – Mar', emoji: '☀️', desc: 'Best time to visit. Cooler temperatures, less humidity, and the Calabar Festival in December.' },
      { name: 'Early Rains', months: 'Apr – Jun', emoji: '🌦️', desc: 'Rains begin in the south. Still manageable for travel. Lush green landscapes emerge.' },
      { name: 'Peak Rains', months: 'Jul – Sep', emoji: '🌧️', desc: 'Heavy rains across the south. Lagos can experience flooding. Travel to the north is easier.' },
      { name: 'Harmattan', months: 'Dec – Feb', emoji: '💨', desc: 'Dry, dusty wind from the Sahara. Visibility reduced, skin gets dry — but temperatures are pleasant.' },
    ],
    tip: 'Lagos is hot and humid year-round (28–35°C). Pack light, breathable clothing and always carry water. The harmattan season requires moisturiser and lip balm.',
  },
  'visit-eg': {
    overview: 'Egypt is predominantly desert — hot and dry with very little rainfall. The Nile Valley and Mediterranean coast are more temperate. Winter (Oct–Apr) is the ideal time to visit most of Egypt.',
    seasons: [
      { name: 'Winter / Peak Season', months: 'Oct – Apr', emoji: '☀️', desc: 'Best time to visit. Mild temperatures (20–28°C) perfect for pyramids, Nile cruises, and desert exploration.' },
      { name: 'Spring', months: 'Mar – May', emoji: '🌸', desc: 'Warm and pleasant. The khamsin wind can bring sandstorms in March–April. Still good for sightseeing.' },
      { name: 'Summer', months: 'Jun – Sep', emoji: '🌡️', desc: 'Extremely hot (40–45°C) in Luxor and Aswan. The Red Sea coast is popular for diving. Avoid inland sites.' },
      { name: 'Nile Flood Season', months: 'Jul – Sep', emoji: '💧', desc: 'Historically the Nile flood season — now controlled by the Aswan Dam. Lush Delta landscapes.' },
    ],
    tip: 'Always carry water — dehydration is a real risk in Egyptian heat. Dress modestly when visiting mosques and temples. Sunrise visits to the Pyramids are magical and cooler.',
  },
}

// ── PER-COUNTRY TRAVEL INFO ─────────────────────────────────────────────────
const COUNTRY_TRAVEL_INFO = {
  'visit-jor': {
    visa: { flag: '🛂', title: 'Visa', info: 'Many visitors can obtain a visa on arrival or use the Jordan Pass, subject to nationality and current entry rules. Check Jordan\'s official tourism and immigration guidance before departure.' },
    currency: { flag: '💵', title: 'Currency', info: 'Jordanian Dinar (JOD). Cards are common at hotels and larger restaurants, while cash is useful for markets, small cafés, taxis, and Bedouin camps.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Jordan is a welcoming destination for visitors. Use normal precautions in busy areas, follow local guidance near borders, and use registered guides and transport for desert excursions.' },
    language: { flag: '🗣️', title: 'Language', info: 'Arabic is the official language. English is widely understood in hotels, tourist sites, and cities. Marhaba means hello and shukran means thank you.' },
    health: { flag: '🏥', title: 'Health', info: 'Stay hydrated in the dry heat, use sun protection, and carry travel insurance. Drink bottled water when travelling outside major hotels and cities.' },
  },
  'visit-rw': {
    visa: { flag: '🛂', title: 'Visa', info: 'Visa on arrival available for most nationalities. E-visa available online at migration.gov.rw. East African citizens enter visa-free. Gorilla trekking permits must be booked separately in advance.' },
    currency: { flag: '💵', title: 'Currency', info: 'Rwandan Franc (RWF). USD widely accepted in hotels and lodges. ATMs available in Kigali and major towns. Credit cards accepted at upscale establishments. Carry cash for rural areas.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Rwanda is one of Africa\'s safest countries. Kigali consistently ranks as the cleanest and safest city on the continent. Low crime rate. Plastic bags are banned — do not bring them into the country.' },
    language: { flag: '🗣️', title: 'Language', info: 'Kinyarwanda is the national language. English and French are official languages. English is widely spoken in Kigali, hotels, and tourist areas. Basic Kinyarwanda phrases are warmly appreciated.' },
    health: { flag: '🏥', title: 'Health', info: 'Yellow fever vaccination required. Malaria prophylaxis recommended for all regions. Altitude sickness possible in Volcanoes National Park (2,400m+). Drink bottled water. Travel insurance strongly recommended.' },
  },
  'visit-ke': {
    visa: { flag: '🛂', title: 'Visa', info: 'Kenya operates an eTA (Electronic Travel Authorisation) system — apply online before travel at etakenya.go.ke. East African Community citizens enter visa-free. Most nationalities approved within 72 hours.' },
    currency: { flag: '💵', title: 'Currency', info: 'Kenyan Shilling (KES). USD widely accepted in safari lodges and tourist areas. M-Pesa mobile money is ubiquitous. ATMs available in all major cities. Forex bureaus offer better rates than airport exchanges.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Nairobi requires standard urban precautions — avoid displaying valuables and use reputable taxis. Safari areas are very safe. Northern border regions near Somalia and Ethiopia require caution. Check travel advisories.' },
    language: { flag: '🗣️', title: 'Language', info: 'Kiswahili and English are official languages. English is widely spoken in business, tourism, and education. Learning a few Swahili phrases (Jambo! Asante!) will earn you warm smiles everywhere.' },
    health: { flag: '🏥', title: 'Health', info: 'Yellow fever certificate required if arriving from endemic countries. Malaria prophylaxis essential for safari areas. Typhoid and hepatitis A vaccinations recommended. Drink bottled water. Comprehensive travel insurance required.' },
  },
  'visit-tz': {
    visa: { flag: '🛂', title: 'Visa', info: 'Tourist visa required for most nationalities — apply online at eservices.immigration.go.tz or on arrival at major entry points. Zanzibar uses the same visa as mainland Tanzania. East African citizens enter visa-free.' },
    currency: { flag: '💵', title: 'Currency', info: 'Tanzanian Shilling (TZS). USD widely accepted in tourist areas and for park fees. Zanzibar accepts USD freely. ATMs available in Dar es Salaam, Arusha, and Stone Town. Carry cash for remote areas.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Tanzania is generally safe for tourists. Zanzibar is very safe. Dar es Salaam requires standard city precautions. Petty theft can occur in busy markets. Safari areas are extremely safe. Avoid walking alone at night in cities.' },
    language: { flag: '🗣️', title: 'Language', info: 'Kiswahili is the national language and one of Africa\'s great lingua francas. English is widely spoken in tourism and business. On Zanzibar, Arabic influence is strong. Learning basic Swahili is easy and rewarding.' },
    health: { flag: '🏥', title: 'Health', info: 'Yellow fever certificate required if arriving from endemic countries. Malaria prophylaxis essential — Tanzania is high-risk. Kilimanjaro climbers should acclimatise properly. Drink bottled water. Comprehensive travel insurance essential.' },
  },
  'visit-gh': {
    visa: { flag: '🛂', title: 'Visa', info: 'Visa on arrival available for most nationalities at Kotoka International Airport. ECOWAS citizens enter visa-free. Ghana Card required for Ghanaian diaspora. Apply for e-visa at ghanaimmigration.gov.gh before travel.' },
    currency: { flag: '💵', title: 'Currency', info: 'Ghanaian Cedi (GHS). USD and GBP can be exchanged at forex bureaus (better rates than banks). ATMs widely available in Accra and major cities. Mobile money (MTN MoMo) is widely used. Carry local currency for markets.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Ghana is one of West Africa\'s most stable and safe countries. Accra is generally safe with standard urban precautions. Avoid displaying expensive items. Northern regions near Burkina Faso border require caution. Check current advisories.' },
    language: { flag: '🗣️', title: 'Language', info: 'English is the official language and widely spoken across the country. Over 80 local languages including Twi, Ga, Ewe, and Hausa. Twi is the most widely spoken local language — "Akwaaba" means welcome!' },
    health: { flag: '🏥', title: 'Health', info: 'Yellow fever vaccination required. Malaria prophylaxis essential — Ghana is high-risk. Typhoid and hepatitis A vaccinations recommended. Drink bottled water only. Comprehensive travel insurance strongly recommended.' },
  },
  'visit-za': {
    visa: { flag: '🛂', title: 'Visa', info: 'Visa-free entry for citizens of most Western countries, EU, and Commonwealth nations for up to 90 days. Apply for a visa at the nearest South African embassy if required. Passport must be valid for 30 days beyond departure.' },
    currency: { flag: '💵', title: 'Currency', info: 'South African Rand (ZAR). Credit and debit cards widely accepted everywhere. ATMs abundant in cities and towns. USD and EUR easily exchanged. Tipping is customary — 10-15% in restaurants, R20-50 for guides and porters.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'South Africa requires vigilance in cities — Johannesburg and Cape Town have areas to avoid. Use Uber rather than street taxis. Never leave valuables in cars. Safari areas and tourist zones are very safe. Always lock car doors while driving.' },
    language: { flag: '🗣️', title: 'Language', info: 'South Africa has 11 official languages. English is the language of business and tourism and widely understood. Zulu, Xhosa, Afrikaans, and Sotho are the most widely spoken. "Howzit" is the universal South African greeting.' },
    health: { flag: '🏥', title: 'Health', info: 'Malaria risk in Kruger and Limpopo — prophylaxis recommended for safari areas. No yellow fever requirement unless arriving from endemic countries. Tap water is safe to drink in cities. Comprehensive travel insurance essential.' },
  },
  'visit-ma': {
    visa: { flag: '🛂', title: 'Visa', info: 'Visa-free entry for citizens of EU, USA, UK, Canada, Australia, and most Western countries for up to 90 days. African Union passport holders may require a visa. Apply at the nearest Moroccan embassy if required.' },
    currency: { flag: '💵', title: 'Currency', info: 'Moroccan Dirham (MAD). Currency cannot be exported — exchange back before leaving. ATMs widely available. Credit cards accepted in hotels and restaurants. Cash essential for souks and medinas. Bargaining is expected in markets.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Morocco is generally safe for tourists. Medinas can be overwhelming — use a licensed guide for first visits. Beware of unofficial guides and commission-based touts. Solo female travellers should dress modestly. Sahara tours are very safe.' },
    language: { flag: '🗣️', title: 'Language', info: 'Arabic (Darija dialect) and Tamazight (Berber) are official languages. French is widely spoken in business and tourism. Spanish is common in the north. English is increasingly spoken in tourist areas. Learning "Shukran" (thank you) goes a long way.' },
    health: { flag: '🏥', title: 'Health', info: 'No mandatory vaccinations for most travellers. Hepatitis A and typhoid recommended. Drink bottled water — tap water is not recommended for tourists. Food hygiene in medinas varies — eat at busy, reputable stalls. Travel insurance recommended.' },
  },
  'visit-ca': {
    visa: { flag: '🛂', title: 'Visa', info: 'Visa-free or eTA entry for many nationalities including the US, EU, UK, Australia and Japan. Check Canada.ca for the latest entry requirements and eTA rules.' },
    currency: { flag: '💵', title: 'Currency', info: 'Canadian Dollar (CAD). Credit cards accepted widely. Cash is useful for small markets, local snacks, and tips.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Quebec is safe and visitor-friendly. Standard city precautions apply, especially in busy tourist areas. Public transit and pedestrian streets are generally secure.' },
    language: { flag: '🗣️', title: 'Language', info: 'French is the primary language in Quebec, with English commonly spoken in Montreal. Basic French phrases are appreciated and enhance the experience.' },
    health: { flag: '🏥', title: 'Health', info: 'No special vaccinations required for most travellers. Carry travel insurance for medical coverage. Tap water is safe and widely available.' },
  },
  'visit-us': {
    visa: { flag: '🛂', title: 'Visa', info: 'The U.S. requires most international visitors to apply for a visa or an ESTA travel authorization. Check travel.state.gov for the latest entry rules.' },
    currency: { flag: '💵', title: 'Currency', info: 'U.S. Dollar (USD). Credit cards are accepted almost everywhere. Cash is useful for tips, markets, and smaller vendors.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Safety varies by city and region. Use normal travel precautions in major cities, keep belongings secure, and be aware of weather hazards like hurricanes or wildfires during season.' },
    language: { flag: '🗣️', title: 'Language', info: 'English is the primary language. Spanish is widely spoken in many cities and states. Local signage and service are available in multiple languages in tourist areas.' },
    health: { flag: '🏥', title: 'Health', info: 'Travel insurance is strongly recommended due to high medical costs. Most states have safe drinking water. Check regional weather alerts and bring sun protection for outdoor activities.' },
  },
  'visit-ug': {
    visa: { flag: '🛂', title: 'Visa', info: 'East Africa Tourist Visa covers Uganda, Kenya, and Rwanda — excellent value for multi-country trips. Single-entry Uganda visa available on arrival or online at visas.immigration.go.ug. Gorilla permits must be booked well in advance.' },
    currency: { flag: '💵', title: 'Currency', info: 'Ugandan Shilling (UGX). USD widely accepted in hotels and lodges. ATMs available in Kampala and major towns. Mobile money (MTN and Airtel) widely used. Carry cash for rural areas and national park fees.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Uganda is generally safe for tourists. Kampala requires standard urban precautions. Bwindi and safari areas are very safe. Avoid the DRC border regions. Check advisories for northern Uganda. Use reputable tour operators for all activities.' },
    language: { flag: '🗣️', title: 'Language', info: 'English and Kiswahili are official languages. Luganda is the most widely spoken local language in the south. Over 40 local languages spoken across the country. English is widely understood in Kampala and tourist areas.' },
    health: { flag: '🏥', title: 'Health', info: 'Yellow fever vaccination required. Malaria prophylaxis essential — Uganda is high-risk. Gorilla trekking requires a health check — do not trek if you have a cold or illness (to protect the gorillas). Drink bottled water. Comprehensive travel insurance essential.' },
  },
  'visit-ng': {
    visa: { flag: '🛂', title: 'Visa', info: 'Visa required for most nationalities — apply online at immigration.gov.ng or at Nigerian embassies. ECOWAS citizens enter visa-free. Business visa available for commercial visits. Allow 2-4 weeks for processing. Yellow fever certificate required.' },
    currency: { flag: '💵', title: 'Currency', info: 'Nigerian Naira (NGN). USD widely accepted in Lagos and Abuja hotels. Bureau de change offers better rates than banks. ATMs available but can be unreliable — carry backup cash. Mobile money and bank transfers widely used.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Lagos and Abuja are manageable with standard precautions. Avoid displaying wealth. Use reputable drivers and avoid night travel. Northern states (Borno, Yobe, Zamfara) have active security concerns — avoid. Check current FCO/State Dept advisories before travel.' },
    language: { flag: '🗣️', title: 'Language', info: 'English is the official language and widely spoken. Over 500 local languages including Yoruba, Hausa, and Igbo. Pidgin English (Naija) is the informal lingua franca understood across the country. "How far?" is the universal Nigerian greeting.' },
    health: { flag: '🏥', title: 'Health', info: 'Yellow fever vaccination required — carry your certificate. Malaria prophylaxis essential. Typhoid and hepatitis A vaccinations recommended. Drink bottled water only. Comprehensive travel insurance with medical evacuation cover strongly recommended.' },
  },
  'visit-eg': {
    visa: { flag: '🛂', title: 'Visa', info: 'Visa on arrival available for most nationalities at Cairo, Luxor, and Hurghada airports. E-visa available online at visa2egypt.gov.eg. Sinai-only entry available for Red Sea resort visitors. Israeli passport holders may face restrictions.' },
    currency: { flag: '💵', title: 'Currency', info: 'Egyptian Pound (EGP). USD and EUR widely accepted in tourist areas. ATMs abundant in cities and tourist sites. Bargaining expected in bazaars and markets. Tipping (baksheesh) is an important part of Egyptian culture — always carry small notes.' },
    safety: { flag: '🛡️', title: 'Safety', info: 'Major tourist sites (Cairo, Luxor, Aswan, Red Sea) are very safe with heavy security presence. Sinai Peninsula (outside Sharm el-Sheikh) requires caution. Western Desert border areas should be avoided. Petty scams target tourists in bazaars — stay alert.' },
    language: { flag: '🗣️', title: 'Language', info: 'Arabic is the official language. Egyptian Arabic dialect is widely understood across the Arab world. English is spoken in tourist areas, hotels, and by guides. French is understood by older Egyptians. Learning "Shukran" and "La shukran" (no thank you) is essential.' },
    health: { flag: '🏥', title: 'Health', info: 'No mandatory vaccinations for most travellers. Hepatitis A and typhoid recommended. Drink bottled water only — tap water is not safe. Heat exhaustion is a real risk in summer — stay hydrated. Comprehensive travel insurance with medical evacuation recommended.' },
  },
}

const COUNTRY_DATA = {
  'visit-jor': {
    name: 'Jordan', heroImage: '/images/jordan.jpg',
    description: 'A remarkable crossroads of ancient civilizations, welcoming cities, desert landscapes, and Red Sea shores, where Petra, Wadi Rum, the Dead Sea, and Amman create an unforgettable journey.',
    highlights: [
      { icon: 'globe', title: 'Petra', desc: 'Walk through the Siq to Petra\'s rose-red Treasury, then explore the Monastery and mountain trails of the Nabataean capital.' },
      { icon: 'sun', title: 'Wadi Rum', desc: 'Cross a spectacular desert of red sand and granite by 4x4 or camel, then sleep beneath Jordan\'s exceptionally clear night sky.' },
      { icon: 'heart', title: 'Dead Sea', desc: 'Float in mineral-rich water and enjoy restorative mud treatments at resorts overlooking the Jordan Valley.' },
      { icon: 'location', title: 'Amman', desc: 'Discover the Citadel, Roman Theatre, lively food scene, galleries, and generous hospitality of Jordan\'s modern capital.' },
      { icon: 'star', title: 'Jerash', desc: 'Explore one of the best-preserved Roman cities outside Italy, with colonnaded streets, temples, and theatres.' },
      { icon: 'map', title: 'Aqaba', desc: 'Relax on Jordan\'s Red Sea coast with warm water, coral reefs, diving, and seafood by the Gulf of Aqaba.' },
    ],
  },
  'visit-rw': {
    name: 'Rwanda', heroImage: '/images/Rwanda.jpg',
    description: 'The Land of a Thousand Hills — where mountain gorillas roam ancient rainforests, rolling green hills stretch to the horizon, and a resilient nation has built one of Africa\'s most inspiring success stories.',
    highlights: [
      { icon: 'globe', title: 'Mountain Gorillas', desc: 'Trek through Volcanoes National Park to encounter endangered mountain gorillas in their natural habitat.' },
      { icon: 'map', title: 'Nyungwe Forest', desc: "One of Africa's oldest rainforests — home to chimpanzees, colobus monkeys, and 300+ bird species." },
      { icon: 'location', title: 'Thousand Hills', desc: "Rwanda's iconic rolling green hills create some of the most breathtaking landscapes on the continent." },
      { icon: 'star', title: 'Kigali City', desc: "One of Africa's cleanest and safest capitals — vibrant culture, world-class cuisine, and rich history." },
      { icon: 'sun', title: 'Akagera National Park', desc: "Big Five safari experiences in Rwanda's only savanna national park, bordering Tanzania." },
      { icon: 'heart', title: 'Lake Kivu', desc: 'Stunning freshwater lake on the Congo border — perfect for relaxation, kayaking, and island hopping.' },
    ],
  },
  'visit-ke': {
    name: 'Kenya', heroImage: '/images/Kenya.jpg',
    description: 'The safari capital of the world — where the Great Migration thunders across the Maasai Mara, snow-capped Kilimanjaro frames vast elephant herds, and the Indian Ocean coast offers paradise-level beaches.',
    highlights: [
      { icon: 'sun', title: 'Maasai Mara', desc: "Witness the Great Migration — over 1.5 million wildebeest crossing the Mara River in one of nature's greatest spectacles." },
      { icon: 'location', title: 'Mount Kenya', desc: "Africa's second highest peak offers world-class trekking through moorlands, glaciers, and alpine meadows." },
      { icon: 'globe', title: 'Amboseli', desc: 'Iconic views of Kilimanjaro framing vast elephant herds — one of the most photographed landscapes in Africa.' },
      { icon: 'heart', title: 'Diani Beach', desc: 'Pristine white sand beaches on the Indian Ocean coast — snorkeling, diving, and luxury beach resorts.' },
      { icon: 'star', title: 'Nairobi National Park', desc: "The world's only national park within a capital city — lions, rhinos, and giraffes against a city skyline." },
      { icon: 'flag', title: 'Maasai Culture', desc: 'Engage with the iconic Maasai people — their traditions, beadwork, and warrior culture are unforgettable.' },
    ],
  },
  'visit-tz': {
    name: 'Tanzania', heroImage: '/images/tanzania.jpg',
    description: 'Africa\'s crown jewel — where the Serengeti hosts the world\'s greatest wildlife spectacle, Kilimanjaro pierces the clouds, and Zanzibar\'s spice-scented beaches await at the end of every adventure.',
    highlights: [
      { icon: 'sun', title: 'Serengeti', desc: 'Witness millions of wildebeest and zebra migrate across the endless golden plains in the greatest show on Earth.' },
      { icon: 'location', title: 'Mt. Kilimanjaro', desc: "Africa's highest peak at 5,895m — the world's tallest free-standing mountain and a bucket-list climb." },
      { icon: 'heart', title: 'Zanzibar', desc: 'Turquoise waters, coral reefs, spice farms, and historic Stone Town on the Indian Ocean island paradise.' },
      { icon: 'globe', title: 'Ngorongoro Crater', desc: "The world's largest intact volcanic caldera — a natural enclosure sheltering 30,000+ animals including the Big Five." },
      { icon: 'star', title: 'Selous Reserve', desc: "Africa's largest game reserve — remote, wild, and home to more elephants than anywhere else on the continent." },
      { icon: 'camera', title: 'Tarangire Park', desc: "Famous for its ancient baobab trees and massive elephant herds — a photographer's dream destination." },
    ],
  },
  'visit-gh': {
    name: 'Ghana', heroImage: '/images/Ghana.jpg',
    description: 'Gateway to West Africa — where ancient empires shaped the continent, vibrant culture pulses through every city, warm hospitality is legendary, and the roots of the African diaspora run deep.',
    highlights: [
      { icon: 'flag', title: 'Cape Coast Castle', desc: "UNESCO World Heritage Site — a powerful testament to the transatlantic slave trade and African resilience." },
      { icon: 'globe', title: 'Kumasi & Ashanti', desc: "Home of the Ashanti Kingdom — explore traditional crafts, kente cloth weaving, and royal palaces." },
      { icon: 'sun', title: 'Mole National Park', desc: "Ghana's largest wildlife sanctuary — elephants, antelopes, baboons, and over 300 bird species." },
      { icon: 'heart', title: 'Accra Nightlife', desc: "Vibrant capital city with world-class Afrobeats music scene, art galleries, and incredible street food." },
      { icon: 'location', title: 'Kakum Canopy Walk', desc: "Walk 40m above the rainforest floor on suspension bridges through pristine tropical forest." },
      { icon: 'star', title: 'Volta Region', desc: "Breathtaking landscapes, waterfalls, and Lake Volta — the world's largest artificial lake by surface area." },
    ],
  },
  'visit-za': {
    name: 'South Africa', heroImage: '/images/Southafrica.jpg',
    description: 'The Rainbow Nation — where Cape Town\'s iconic Table Mountain meets world-class wine estates, the Big Five roam Kruger National Park, and eleven official languages tell a story of extraordinary diversity.',
    highlights: [
      { icon: 'location', title: 'Cape Town', desc: "One of the world's most beautiful cities — Table Mountain, Boulders Beach penguins, and Cape Winelands." },
      { icon: 'sun', title: 'Kruger National Park', desc: "Africa's premier safari destination — 20,000 sq km of wilderness with the Big Five and 500+ bird species." },
      { icon: 'heart', title: 'Garden Route', desc: "South Africa's most scenic drive — dramatic coastline, ancient forests, whale watching, and charming towns." },
      { icon: 'star', title: 'Winelands', desc: "Stellenbosch, Franschhoek, and Paarl — world-class wine, gourmet food, and Cape Dutch architecture." },
      { icon: 'globe', title: 'Drakensberg', desc: "The 'Dragon Mountains' offer spectacular hiking, ancient San rock art, and breathtaking amphitheatre views." },
      { icon: 'flag', title: 'Robben Island', desc: "UNESCO Heritage Site where Nelson Mandela was imprisoned — a moving and essential piece of history." },
    ],
  },
  'visit-ma': {
    name: 'Morocco', heroImage: '/images/Morroco.jpg',
    description: 'Where the Sahara meets the Atlantic — ancient medinas echo with centuries of trade, the Atlas Mountains shelter Berber villages, and the golden dunes of the Sahara stretch endlessly to the horizon.',
    highlights: [
      { icon: 'location', title: 'Marrakech Medina', desc: "Lose yourself in the maze of souks, riads, and the legendary Jemaa el-Fna square — a UNESCO heritage site." },
      { icon: 'sun', title: 'Sahara Desert', desc: "Camel trek into the golden dunes of Erg Chebbi at sunrise — the most iconic experience in all of Morocco." },
      { icon: 'globe', title: 'Fes el-Bali', desc: "The world's largest car-free urban area — medieval alleyways, the famous tanneries, and historic madrasas." },
      { icon: 'heart', title: 'Chefchaouen', desc: "The legendary 'Blue City' — a dreamlike medina painted in shades of blue nestled in the Rif Mountains." },
      { icon: 'star', title: 'Atlas Mountains', desc: "Hike through Berber villages, dramatic gorges, and the highest peak in North Africa — Jebel Toubkal at 4,167m." },
      { icon: 'camera', title: 'Essaouira', desc: "A windswept Atlantic coastal city with a beautifully preserved Portuguese rampart and vibrant arts scene." },
    ],
  },
  'visit-ca': {
    name: 'Canada', heroImage: '/images/canada.jpg',
    description: 'From the cobblestone streets of Old Québec to the vast Canadian Rockies — a land of bilingual charm, maple-scented seasons, and some of North America\'s most scenic motorcoach routes.',
    highlights: [
      { icon: 'globe', title: 'Montreal Bus Tours', desc: 'Guided city circuits taking you through Old Montreal, Plateau Mont-Royal, and world-class culinary neighbourhoods.' },
      { icon: 'location', title: 'Québec City Heritage', desc: 'Historic streets, 17th-century fortifications, and the Château Frontenac create a romantic bus tour backdrop.' },
      { icon: 'heart', title: 'Capital Discoveries', desc: 'Ottawa\'s Rideau Canal, Parliament Hill, and national museums are easy to explore with expert guides.' },
      { icon: 'star', title: 'Scenic Drives', desc: 'Fall colour and mountain views along the St. Lawrence, Laurentians and Eastern Townships are perfect for coaches.' },
      { icon: 'sun', title: 'Maple & Food Culture', desc: 'Seasonal sugar shacks, poutine tasting, and local cheese roads make every tour delicious.' },
      { icon: 'flag', title: 'French-Canadian Experience', desc: 'Feel the unique blend of North American openness and European heritage that defines Quebec.' },
    ],
  },
  'visit-us': {
    name: 'United States', heroImage: '/images/united states.jpg',
    description: 'From the Grand Canyon\'s breathtaking rim to the neon glow of the Las Vegas Strip — America\'s iconic landscapes, vibrant cities, and legendary road trips await on every guided tour.',
    highlights: [
      { icon: 'globe', title: 'Iconic Cities', desc: 'New York, Los Angeles, Chicago, and Miami each offer unforgettable culture, dining, and entertainment.' },
      { icon: 'location', title: 'National Parks', desc: 'America\'s national park system includes Yellowstone, Grand Canyon, Yosemite, and many more bucket-list landscapes.' },
      { icon: 'heart', title: 'Road Trip Routes', desc: 'Classic drives like Route 66 and the Pacific Coast Highway define the American travel experience.' },
      { icon: 'star', title: 'Cultural Variety', desc: 'Every region has a distinct personality — Southern hospitality, Pacific Coast cool, and Midwestern warmth all in one country.' },
      { icon: 'sun', title: 'Year-round Adventure', desc: 'Winter skiing, summer beaches, desert hikes, and fall foliage are all accessible on different itineraries.' },
      { icon: 'flag', title: 'Food & Festivals', desc: 'From jazz in New Orleans to the Rose Parade in Pasadena, American celebrations are as varied as the landscape.' },
    ],
  },
  'visit-ug': {
    name: 'Uganda', heroImage: '/images/uganda.jpg',
    description: 'The Pearl of Africa — where mountain gorillas and chimpanzees share ancient forests, the mighty Nile begins its 6,000km journey, and the equator runs through one of the continent\'s most biodiverse nations.',
    highlights: [
      { icon: 'globe', title: 'Bwindi Forest', desc: "Home to almost half the world's remaining mountain gorillas — a once-in-a-lifetime trekking experience." },
      { icon: 'sun', title: 'Source of the Nile', desc: "Witness the birth of the world's longest river at Jinja — home to world-class white-water rafting and kayaking." },
      { icon: 'heart', title: 'Queen Elizabeth Park', desc: "Famous for its tree-climbing lions and massive hippo pods along the Kazinga Channel." },
      { icon: 'star', title: 'Kibale Forest', desc: "The world's best place to trek chimpanzees — a tropical paradise with 13 primate species." },
      { icon: 'location', title: 'Rwenzori Mountains', desc: "'Mountains of the Moon' — glaciers, crater lakes, and dramatic equatorial peaks along the DRC border." },
      { icon: 'flag', title: 'Lake Victoria', desc: "Africa's largest lake — a vast inland sea spanning three countries with island communities and rich fishing traditions." },
    ],
  },
  'visit-ng': {
    name: 'Nigeria', heroImage: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg',
    description: 'Africa\'s most populous nation and largest economy — a powerhouse of culture, music, film, and entrepreneurship where over 250 ethnic groups create an extraordinary mosaic of traditions and ambitions.',
    highlights: [
      { icon: 'star', title: 'Lagos', desc: "Africa's largest city — a relentless energy hub with world-class restaurants, beaches, art, and nightlife." },
      { icon: 'globe', title: 'Afrobeats Culture', desc: "The global epicentre of Afrobeats music — attend live shows, recording studios, and music festivals." },
      { icon: 'heart', title: 'Yankari Game Reserve', desc: "Nigeria's premier safari park — elephants, baboons, and warm spring pools in the northern savanna." },
      { icon: 'location', title: 'Abuja Architecture', desc: "A planned capital city with striking modernist architecture, the National Mosque, and Aso Rock landmark." },
      { icon: 'sun', title: 'Calabar Festival', desc: "West Africa's biggest street party — a month-long celebration of culture, music, and masquerade in December." },
      { icon: 'camera', title: 'Lekki Conservation', desc: "Walk Africa's longest canopy walkway through mangrove forests just outside Lagos city." },
    ],
  },
  'visit-eg': {
    name: 'Egypt', heroImage: '/images/egypt.jpg',
    description: 'The cradle of civilization — where the Great Pyramids of Giza have stood for 4,500 years, the Nile Valley harbours the world\'s greatest concentration of ancient monuments, and modern Cairo buzzes with 20 million souls.',
    highlights: [
      { icon: 'star', title: 'Giza Pyramids', desc: "The last surviving Wonder of the Ancient World — the Great Pyramid, Sphinx, and Valley Temple await." },
      { icon: 'location', title: 'Luxor Temples', desc: "The world's greatest open-air museum — Karnak, Valley of the Kings, and Hatshepsut's mortuary temple." },
      { icon: 'sun', title: 'Nile River Cruise', desc: "Sail between Luxor and Aswan on a traditional felucca or luxury cruise, passing ancient temples at every bend." },
      { icon: 'heart', title: 'Red Sea Riviera', desc: "Hurghada and Sharm el-Sheikh — world-class coral reefs, crystal waters, and luxury beach resorts." },
      { icon: 'globe', title: 'Cairo Museum', desc: "The Egyptian Museum houses over 120,000 artifacts including the treasures of Tutankhamun's tomb." },
      { icon: 'camera', title: 'Abu Simbel', desc: "Ramesses II's massive rock temples, relocated to save them from rising Nile waters — a UNESCO masterpiece." },
    ],
  },
}

const detectBase64Mime = (b64) => {
  try {
    const head = atob(b64.slice(0, 16))
    if (head.startsWith('\x89PNG')) return 'image/png'
    if (head.startsWith('GIF8')) return 'image/gif'
    if (head.charCodeAt(0) === 0xFF && head.charCodeAt(1) === 0xD8) return 'image/jpeg'
  } catch { /* ignore */ }
  return 'image/jpeg'
}

const getImageSrc = (src) => {
  if (!src || typeof src !== 'string') return null
  if (src.startsWith('data:')) return src
  if (src.startsWith('http://') || src.startsWith('https://')) return src
  if (src.startsWith('/') && /\.(jpe?g|png|gif|webp|svg|avif)(\?.*)?$/i.test(src)) return src
  if (src.length > 100) {
    const clean = src.replace(/^data:[^,]+,/, '')
    const mime = detectBase64Mime(clean)
    return `data:${mime};base64,${clean}`
  }
  return null
}

const resolveTourImage = (tour) => {
  const src = getImageSrc(tour.imageUrl) || getImageSrc(tour.coverimagae)
  if (src) return src
  try {
    const imgs = JSON.parse(tour.tourImagesJson || '[]')
    if (Array.isArray(imgs) && imgs.length > 0) return getImageSrc(imgs[0]?.url || imgs[0]) || null
  } catch { /* ignore */ }
  return null
}

const getContentCardImage = (countrySlug, section, title) => {
  const heroImage = COUNTRY_DATA[countrySlug]?.heroImage || '/images/damian-patkowski-T-LfvX-7IVg-unsplash.jpg'
  const contentImageMap = {
    'visit-rw': {
      culture: {
        'Umuganda': '/images/umuganda.jpg',
        'Intore Dance': '/images/intore.jpg',
        'Imigongo Art': '/images/dusabimana-aimable-UESQyiAKakY-unsplash.jpg',
        'Umuganura': '/images/umuganura.jpg',
      },
      food: {
        'Isombe': '/images/isombe.jpg',
        'Brochettes': '/images/brochettes.jpg',
        'Matoke': '/images/matoke.jpg',
        'Rwandan Coffee': '/images/coffee.jpg',
        'Urwagwa': '/images/urwagwa.jpg',
        'Akabenz': '/images/pork.jpg',
      },
    },
    'visit-jor': {
      culture: {
        'Nabataean Heritage': '/images/Nabataean Heritage.jpg',
        'Arabic Coffee': '/images/Arabic Coffee.jpg',
        'Bedouin Traditions': '/images/Bedouin Traditions.jpg',
        'Jordanian Craft': '/images/Jordanian Craft.jpg',
      },
      food: {
        'Fattoush': '/images/Fattoush.jpg',
        'Mansaf': '/images/Mansaf.jpg',
        'Falafel & Hummus': '/images/Falafel & Hummus.jpg',
        'Maklouba': '/images/Maklouba.jpg',
        'Mint Tea': '/images/Mint Tea.jpg',
        'Knafeh': '/images/Knafeh.jpg',
      },
    },
    'visit-ke': {
      culture: {
        'Maasai Warriors': '/images/massai.jpg',
        'Benga Music': '/images/kenya dance.jpg',
        'Swahili Culture': '/images/swahili culture.jpg',
        'Lamu Festival': '/images/kenya destival.jpg',
      },
      food: {
        'Nyama Choma': '/images/choma.jpg',
        'Ugali': '/images/ugali.jpg',
        'Pilau': '/images/pilau.jpg',
        'Githeri': '/images/ghai.jpg',
        'Tropical Fruits': '/images/tropicl fruits.jpg',
        'Chai': '/images/chai.jpg',
      },
    },
    'visit-tz': {
      culture: {
        'Zanzibar Spice Culture': '/images/spice.jpg',
        'Taarab Music': '/images/taarab.jpg',
        'Maasai Heritage': '/images/massaai heritage.jpg',
        'Tingatinga Art': '/images/art.jpg',
      },
      food: {
        'Zanzibar Pizza': '/images/pizza.jpg',
        'Pilau wa Zanzibar': '/images/pilau zanz.jpg',
        'Urojo Soup': '/images/soup.jpg',
        'Ugali na Samaki': '/images/ugali and fish.jpg',
        'Ndizi Nyama': '/images/nyam.jpg',
        'Sugarcane Juice': '/images/sugarcane.jpg',
      },
    },
    'visit-gh': {
      culture: {
        'Ashanti Kingdom': '/images/kingdom.jpg',
        'Highlife & Afrobeats': '/images/afrobeat.jpg',
        'Kente Weaving': '/images/weaving.jpg',
        'Homowo Festival': '/images/rites.jpg',
      },
      food: {
        'Jollof Rice': '/images/jollof.jpg',
        'Groundnut Soup': '/images/ground soup.jpg',
        'Kelewele': '/images/plantain.jpg',
        'Grilled Tilapia': '/images/tilapia.jpg',
        'Banku & Okro': '/images/corn.jpg',
        'Club Beer': '/images/club beer.jpg',
      },
    },
    'visit-za': {
      culture: {
        'Rainbow Nation': '/images/rainbow.jpg',
        'Zulu Culture': '/images/zuru.jpg',
        'Cape Malay Heritage': '/images/cape malay.jpg',
        'Kwaito & Amapiano': '/images/amapiano.jpg',
      },
      food: {
        'Braai': '/images/braai.jpg',
        'Boerewors': '/images/boerewors.jpg',
        'Bobotie': '/images/bobotie.jpg',
        'Biltong': '/images/biltong.jpg',
        'Cape Wines': '/images/cape wines.jpg',
        'Malva Pudding': '/images/pudding.jpg',
      },
    },
    'visit-ma': {
      culture: {
        'Mint Tea Ceremony': '/images/mint.jpg',
        'Zellige Tilework': '/images/tilework.jpg',
        'Gnawa Music': '/images/gnawa.jpg',
        'Berber Heritage': '/images/berber.jpg',
      },
      food: {
        'Tagine': '/images/tagine.jpg',
        'Couscous': '/images/couscous.jpg',
        'Pastilla': '/images/pastilla.jpg',
        'Msemen': '/images/flatbread.jpg',
        'Mint Tea': '/images/mint tea.jpg',
        'Fresh Orange Juice': '/images/orange juice.jpg',
      },
    },
    'visit-ca': {
      culture: {
        'Francophone Flair': '/images/francophone fair.jpg',
        'Festival City': '/images/festival city.jpg',
        'Heritage Architecture': '/images/heritage.jpg',
        'Sugar Shack Season': '/images/sugar shack.jpg',
      },
      food: {
        'Poutine': '/images/poutine.jpg',
        'Montreal Smoked Meat': '/images/smoked meat.jpg',
        'Tourtière': '/images/tourtiere.jpg',
        'Maple Desserts': '/images/maple desserts.jpg',
        'Cheese & Charcuterie': '/images/cheese.jpg',
        'Coffee Culture': '/images/cafe.jpg',
      },
    },
    'visit-us': {
      culture: {
        'Music Capitals': '/images/music center.jpg',
        'Iconic Cities': '/images/iconic cities.jpg',
        'Regional Traditions': '/images/ranching.jpg',
        'Festivals & Holidays': '/images/4th.jpg',
      },
      food: {
        'Classic Burger': '/images/burger.jpg',
        'Barbecue': '/images/barbecue.jpg',
        'New York Pizza': '/images/pizza.jpg',
        'Lobster Roll': '/images/lobster.jpg',
        'Tex-Mex': '/images/tex-mex.jpg',
        'Apple Pie': '/images/apple pie.jpg',
      },
    },
    'visit-ug': {
      culture: {
        'Nollywood': '/images/nollywood.jpg',
        'Afrobeats Global': '/images/afrobeat.jpg',
        'Benin Bronzes': '/images/benin bronze.jpg',
        'Eyo Festival': '/images/eyo festival.jpg',
      },
      food: {
        'Jollof Rice': '/images/jollof.jpg',
        'Egusi Soup': '/images/egusi.jpg',
        'Suya': '/images/suya.jpg',
        'Pounded Yam & Egusi': '/images/pounded yam.jpg',
        'Pepper Soup': '/images/pepper soup.jpg',
        'Chapman': '/images/chapman.jpg',
      },
    },
    'visit-eg': {
      culture: {
        'Pharaonic Legacy': '/images/pharaonic.jpg',
        'Islamic Cairo': '/images/cairo.jpg',
        'Om Kalthoum Legacy': '/images/kalthoum.jpg',
        'Whirling Dervishes': '/images/whirling.jpg',
      },
      food: {
        'Ful Medames': '/images/ful medames.jpg',
        'Koshari': '/images/koshari.jpg',
        'Shawarma': '/images/shawarma.jpg',
        'Moussaka': '/images/moussaka.jpg',
        'Karkadeh': '/images/karkdeh.jpg',
        'Om Ali': '/images/om ali.jpg',
      },
    },
    travel: {
      'Visa': '/images/visa.jpg',
      'Currency': '/images/currency.jpg',
      'Safety': '/images/police.jpg',
      'Language': '/images/language.jpg',
      'Health': '/images/vaccinee.jpg',
    },
  }
  return contentImageMap[countrySlug]?.[section]?.[title] || contentImageMap.travel?.[title] || heroImage
}

const TourSkeleton = () => (
  <div className="cp-tours-grid">
    {[1, 2, 3].map(i => (
      <div key={i} style={{ borderRadius: '18px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', animation: 'skeleton-pulse 1.6s ease-in-out infinite', animationDelay: `${i * 0.15}s` }}>
        <div style={{ height: '175px', background: '#e2e8f0' }} />
        <div style={{ padding: '18px 20px' }}>
          <div style={{ height: '14px', background: '#e2e8f0', borderRadius: '8px', marginBottom: '10px', width: '78%' }} />
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '6px', marginBottom: '6px' }} />
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '6px', width: '60%' }} />
        </div>
      </div>
    ))}
  </div>
)

const PLACES_BY_COUNTRY = {
  'visit-rw': [
    { id: 1, name: 'Volcanoes National Park', description: 'Home to nearly half of the world\'s remaining mountain gorillas, Volcanoes National Park is a sanctuary for one of Earth\'s most iconic and endangered species. Trek through misty montane forests, encounter these magnificent creatures in their natural habitat, and stand on the slopes of the Virunga volcanic chain. The park offers transformative wildlife encounters that will stay with you forever.', image: '/images/nathalie-lays-746phvt-D9w-unsplash.jpg', position: 'left' },
    { id: 2, name: 'Akagera National Park', description: 'Rwanda\'s only savanna national park, Akagera offers a different side of the country\'s wildlife. Experience Big Five safaris across vast plains, spot massive hippo pods in papyrus-lined lakes, and drive along the Tanzania border through dramatic, wild landscapes. Akagera combines traditional safari adventure with Rwanda\'s unique conservation success story.', image: '/images/emmy-shingiro-bfPerAo-hNc-unsplash.jpg', position: 'right' },
    { id: 3, name: 'Nyungwe Forest', description: 'One of Africa\'s oldest and most biodiverse rainforests, Nyungwe Forest is a sanctuary for chimpanzees, golden monkeys, and over 300 bird species. Walk the famous canopy trails suspended high above the forest floor, trek in search of chimpanzees, and explore pristine wilderness untouched by time. The dense green canopy and abundant wildlife make Nyungwe an unforgettable adventure.', image: '/images/Visit-Rwanda-NH_OO_Lifestyle_Canopy_Walk_0657_MASTER-1920x1280.jpg', position: 'left' },
    { id: 4, name: 'Lake Kivu', description: 'A stunning freshwater lake nestled on the Congo border, Lake Kivu offers a serene escape with breathtaking views. Enjoy kayaking across turquoise waters, explore volcanic islands dotted along the shoreline, relax at lakeside resorts with panoramic views, and experience the tranquility of this remarkable freshwater body that is perfect for unwinding after adventure-filled days.', image: '/images/serrah-galos-bVMnhNOfFCo-unsplash.jpg', position: 'right' },
    { id: 5, name: 'City of Kigali', description: 'Rwanda\'s vibrant capital city is one of Africa\'s cleanest, safest, and most developed urban centers. Explore world-class restaurants serving international and traditional Rwandan cuisine, visit the powerful Kigali Genocide Memorial for a profound historical experience, browse contemporary art galleries, and experience the energy of a nation building its future. Kigali perfectly blends culture, history, and modernity.', image: '/images/Kigali - Pension Plaza & Kigali City Tower.jpg', position: 'left' },
  ],
  'visit-ke': [
    { id: 1, name: 'Maasai Mara', description: 'Witness the Great Migration — over 1.5 million wildebeest crossing the Mara River in one of nature\'s greatest spectacles. Experience unforgettable safari moments and encounter the Big Five in their natural habitat.', image: '/images/Kenya.jpg', position: 'left' },
    { id: 2, name: 'Mount Kenya', description: 'Africa\'s second highest peak offers world-class trekking through moorlands, glaciers, and alpine meadows. Spectacular views and diverse ecosystems await adventurous trekkers.', image: '/images/Kenya.jpg', position: 'right' },
    { id: 3, name: 'Diani Beach', description: 'Pristine white sand beaches on the Indian Ocean coast — snorkeling, diving, and luxury beach resorts. Perfect for relaxation and water activities.', image: '/images/Kenya.jpg', position: 'left' },
    { id: 4, name: 'Nairobi National Park', description: 'The world\'s only national park within a capital city — lions, rhinos, and giraffes against a city skyline. A unique African wildlife experience.', image: '/images/Kenya.jpg', position: 'right' },
  ],
  'visit-tz': [
    { id: 1, name: 'Serengeti', description: 'Witness millions of wildebeest and zebra migrate across the endless golden plains in the greatest show on Earth. The ultimate safari experience.', image: '/images/tanzania.jpg', position: 'left' },
    { id: 2, name: 'Mt. Kilimanjaro', description: 'Africa\'s highest peak at 5,895m — the world\'s tallest free-standing mountain and a bucket-list climb. Diverse ecosystems from jungle to alpine.', image: '/images/tanzania.jpg', position: 'right' },
    { id: 3, name: 'Zanzibar', description: 'Turquoise waters, coral reefs, spice farms, and historic Stone Town on the Indian Ocean island paradise. A blend of history, culture, and relaxation.', image: '/images/tanzania.jpg', position: 'left' },
    { id: 4, name: 'Ngorongoro Crater', description: 'The world\'s largest intact volcanic caldera — a natural enclosure sheltering 30,000+ animals including the Big Five. Incredible ecosystem and landscape.', image: '/images/tanzania.jpg', position: 'right' },
  ],
  'visit-gh': [
    { id: 1, name: 'Cape Coast Castle', description: 'UNESCO World Heritage Site — a powerful testament to the transatlantic slave trade and African resilience. Important historical and cultural destination.', image: '/images/Ghana.jpg', position: 'left' },
    { id: 2, name: 'Kumasi & Ashanti Kingdom', description: 'Home of the Ashanti Kingdom — explore traditional crafts, kente cloth weaving, and royal palaces. Rich cultural heritage.', image: '/images/Ghana.jpg', position: 'right' },
    { id: 3, name: 'Mole National Park', description: 'Ghana\'s largest wildlife sanctuary — elephants, antelopes, baboons, and over 300 bird species. Premier safari destination.', image: '/images/Ghana.jpg', position: 'left' },
    { id: 4, name: 'Accra', description: 'Vibrant capital city with world-class Afrobeats music scene, art galleries, and incredible street food. Pulsating urban energy.', image: '/images/Ghana.jpg', position: 'right' },
  ],
  'visit-jor': [
    { id: 1, name: 'Petra', description: 'An ancient Nabataean city and one of the New Seven Wonders of the World, featuring the iconic Treasury and Monastery.', image: '/images/petra.jpg', position: 'left' },
    { id: 2, name: 'Wadi Rum', description: 'A protected desert valley with dramatic red sand dunes, towering sandstone mountains, and Bedouin desert camps.', image: '/images/wadi rum.jpg', position: 'right' },
    { id: 3, name: 'The Dead Sea', description: 'The lowest point on Earth, where the extremely high salt content allows visitors to effortlessly float on the water\'s surface.', image: '/images/dead sea.jpg', position: 'left' },
    { id: 4, name: 'Jerash', description: 'An ancient city containing some of the best-preserved Roman architectural ruins outside of Italy, including grand theaters and colonnaded streets.', image: '/images/jerash.jpg', position: 'right' },
    { id: 5, name: 'Amman', description: 'The vibrant capital city, blending modern life with historic sites like the Amman Citadel and the Roman Theater.', image: '/images/amman.jpg', position: 'left' },
  ],
  'visit-za': [
    { id: 1, name: 'Cape Town', description: 'One of the world\'s most beautiful cities — Table Mountain, Boulders Beach penguins, and Cape Winelands. Iconic destination.', image: '/images/Southafrica.jpg', position: 'left' },
    { id: 2, name: 'Kruger National Park', description: 'Africa\'s premier safari destination — 20,000 sq km of wilderness with the Big Five and 500+ bird species. World-class game viewing.', image: '/images/Southafrica.jpg', position: 'right' },
    { id: 3, name: 'Garden Route', description: 'South Africa\'s most scenic drive — dramatic coastline, ancient forests, whale watching, and charming towns. Stunning natural beauty.', image: '/images/Southafrica.jpg', position: 'left' },
    { id: 4, name: 'Winelands', description: 'Stellenbosch, Franschhoek, and Paarl — world-class wine, gourmet food, and Cape Dutch architecture. Wine and culinary excellence.', image: '/images/Southafrica.jpg', position: 'right' },
  ],
  'visit-ma': [
    { id: 1, name: 'Marrakech Medina', description: 'Lose yourself in the maze of souks, riads, and the legendary Jemaa el-Fna square — a UNESCO heritage site. Enchanting and vibrant.', image: '/images/Morroco.jpg', position: 'left' },
    { id: 2, name: 'Sahara Desert', description: 'Camel trek into the golden dunes of Erg Chebbi at sunrise — the most iconic experience in all of Morocco. Pure desert magic.', image: '/images/Morroco.jpg', position: 'right' },
    { id: 3, name: 'Chefchaouen', description: 'The legendary \'Blue City\' — a dreamlike medina painted in shades of blue nestled in the Rif Mountains. Fairytale-like.', image: '/images/Morroco.jpg', position: 'left' },
    { id: 4, name: 'Atlas Mountains', description: 'Hike through Berber villages, dramatic gorges, and the highest peak in North Africa — Jebel Toubkal at 4,167m. Mountain adventure.', image: '/images/Morroco.jpg', position: 'right' },
  ],
  'visit-ca': [
    { id: 1, name: 'Niagara Falls', description: 'One of the world\'s most spectacular natural wonders — thundering cascades of water between Canada and the USA. Iconic and breathtaking.', image: '/images/edward-koorey-Gcc3c6MfSM0-unsplash.jpg', position: 'left' },
    { id: 2, name: 'Montreal', description: 'Vibrant cultural hub with French heritage, historic architecture, world-class dining, and vibrant neighborhoods. Sophisticated urban experience.', image: '/images/michael-descharles-NMkECjnU0IY-unsplash.jpg', position: 'right' },
    { id: 3, name: 'Québec City', description: 'Charming historic streets, 17th-century fortifications, and the iconic Château Frontenac. European charm in North America.', image: '/images/nathan-feyssat-tKhphNkxK00-unsplash.jpg', position: 'left' },
    { id: 4, name: 'Rocky Mountains', description: 'Banff and Lake Louise offer stunning alpine scenery, hiking, and natural beauty. Dramatic mountain landscapes.', image: '/images/matthew-fournier-ycv7guIlR9c-unsplash.jpg', position: 'right' },
    { id: 5, name: 'Banff National Park', description: 'A breathtaking alpine destination with turquoise lakes, mountain vistas, and year-round outdoor adventures. A showcase of Canada\'s wild beauty.', image: '/images/banff national park.jpg', position: 'left' },
  ],
  'visit-us': [
    { id: 1, name: 'Grand Canyon', description: 'One of Earth\'s most awe-inspiring natural wonders — vast canyons, dramatic vistas, and world-class hiking. Unforgettable landscape.', image: '/images/leon-jl-_0aOFIW34rw-unsplash.jpg', position: 'left' },
    { id: 2, name: 'New York City', description: 'The iconic American metropolis — Times Square, Broadway, world-class museums, and legendary dining. Energy and excitement.', image: '/images/jan-folwarczny-ZXBPMnNVtlE-unsplash.jpg', position: 'right' },
    { id: 3, name: 'Yellowstone', description: 'America\'s first national park — geysers, hot springs, waterfalls, and abundant wildlife. Natural thermal wonders.', image: '/images/harrison-hargrave-Gj0jLzQLPrQ-unsplash.jpg', position: 'left' },
    { id: 4, name: 'Las Vegas', description: 'The entertainment capital — world-class shows, casinos, restaurants, and nearby natural attractions. Vegas magic and excitement.', image: '/images/julian-paefgen-uxU_jyu9e7U-unsplash.jpg', position: 'right' },
    { id: 5, name: 'San Francisco', description: 'A cinematic city of steep streets, iconic bridges, diverse neighborhoods, and unforgettable Bay views. A must-see American classic.', image: '/images/san fransisco.jpg', position: 'left' },
  ],
  'visit-ug': [
    { id: 1, name: 'Bwindi Forest', description: 'Home to almost half the world\'s remaining mountain gorillas — a once-in-a-lifetime trekking experience. Intimate wildlife encounter.', image: '/images/uganda.jpg', position: 'left' },
    { id: 2, name: 'Source of the Nile', description: 'Witness the birth of the world\'s longest river at Jinja — home to world-class white-water rafting and kayaking. Adventure and history.', image: '/images/uganda.jpg', position: 'right' },
    { id: 3, name: 'Queen Elizabeth Park', description: 'Famous for its tree-climbing lions and massive hippo pods along the Kazinga Channel. Unique safari experiences.', image: '/images/uganda.jpg', position: 'left' },
    { id: 4, name: 'Kibale Forest', description: 'The world\'s best place to trek chimpanzees — a tropical paradise with 13 primate species. Primate paradise.', image: '/images/uganda.jpg', position: 'right' },
  ],
  'visit-ng': [
    { id: 1, name: 'Lagos', description: 'Africa\'s largest city — a relentless energy hub with world-class restaurants, beaches, art, and nightlife. Dynamic and vibrant.', image: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', position: 'left' },
    { id: 2, name: 'Afrobeats Culture', description: 'The global epicentre of Afrobeats music — attend live shows, visit recording studios, and experience the music scene. Cultural powerhouse.', image: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', position: 'right' },
    { id: 3, name: 'Yankari Game Reserve', description: 'Nigeria\'s premier safari park — elephants, baboons, and warm spring pools in the northern savanna. Safari adventure.', image: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', position: 'left' },
    { id: 4, name: 'Calabar Festival', description: 'West Africa\'s biggest street party — a month-long celebration of culture, music, and masquerade in December. Festive celebration.', image: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', position: 'right' },
  ],
  'visit-eg': [
    { id: 1, name: 'Giza Pyramids', description: 'The last surviving Wonder of the Ancient World — the Great Pyramid, Sphinx, and Valley Temple await. Timeless monuments.', image: '/images/egypt.jpg', position: 'left' },
    { id: 2, name: 'Luxor Temples', description: 'The world\'s greatest open-air museum — Karnak, Valley of the Kings, and Hatshepsut\'s mortuary temple. Ancient wonders.', image: '/images/egypt.jpg', position: 'right' },
    { id: 3, name: 'Nile River Cruise', description: 'Sail between Luxor and Aswan on a traditional felucca or luxury cruise, passing ancient temples. Majestic river journey.', image: '/images/egypt.jpg', position: 'left' },
    { id: 4, name: 'Red Sea Riviera', description: 'Hurghada and Sharm el-Sheikh — world-class coral reefs, crystal waters, and luxury beach resorts. Aquatic paradise.', image: '/images/egypt.jpg', position: 'right' },
  ],
}

const HOTELS_BY_COUNTRY = {
  'visit-jor': [
    { id: 1, name: 'Mövenpick Resort Petra', description: 'A comfortable hotel opposite Petra Visitor Centre, with a rooftop terrace and an ideal base for exploring Jordan\'s ancient Nabataean city.', image: '/images/Mövenpick Resort Petra.jpg' },
    { id: 2, name: 'W Amman', description: 'A contemporary hotel in Abdali with panoramic city views, stylish rooms, and easy access to Amman\'s historic and cultural attractions.', image: '/images/W Amman.jpg' },
    { id: 3, name: 'Kempinski Hotel Ishtar Dead Sea', description: 'A Dead Sea resort with private beach access, mineral-rich spa treatments, and a peaceful setting for wellness and relaxation.', image: '/images/Kempinski Hotel Ishtar Dead Sea.jpg' },
  ],
  'visit-rw': [
    { id: 1, name: 'Radisson Blu Hotel & Convention Centre, Kigali', description: 'Kigali\'s premier luxury hotel offering world-class accommodation, fine dining restaurants, a state-of-the-art spa, and panoramic city views. The perfect base for exploring Rwanda\'s vibrant capital.', image: '/images/radisonn.webp' },
    { id: 2, name: 'Kigali Marriott Hotel', description: 'An iconic luxury property in the heart of Kigali featuring elegant rooms, exceptional dining, a full-service spa, and perfect access to the city\'s best attractions, shopping, and nightlife.', image: '/images/mariott.jpg' },
        { id: 11, name: 'The Pinnacle Kigali', description: 'A premium boutique lodge combining luxury accommodation with authentic Rwandan hospitality, offering stunning views, exceptional cuisine, and curated experiences that celebrate the country\'s rich culture and natural beauty.', image: '/images/the pinnaclei.jpg' },
    { id: 10, name: 'One&Only Gorilla\'s Nest', description: 'An ultra-luxury wilderness retreat near Volcanoes National Park, offering exclusive gorilla trekking experiences, world-class hospitality, gourmet dining, and unparalleled immersion in Rwanda\'s pristine nature.', image: '/images/One&Only Gorilla\'s Nest.jpg' },
    { id: 9, name: 'Hôtel des Mille Collines', description: 'A landmark Kigali hotel known for its iconic history, refined hospitality, and elegant rooms that combine comfort with timeless character.', image: '/images/swimming-pool-facade.jpg' },
    { id: 3, name: 'Kivu Cleo Hotel', description: 'A refined lakeside stay offering peaceful views over Lake Kivu, relaxed luxury, and a calm atmosphere ideal for unwinding after days of adventure.', image: '/images/cleo-lake-kivu-hotel.jpg' },
    { id: 4, name: 'Kivu Serena Hotel (Lake Kivu)', description: 'A stylish lakeside retreat combining panoramic lake views, warm hospitality, and easy access to Rwanda\'s scenic western region and outdoor activities.', image: '/images/kivu serena.jpg' },
    { id: 5, name: 'Akagera Game Lodge', description: 'A classic safari lodge with unforgettable views, comfortable suites, and a front-row seat to Rwanda\'s dramatic wildlife and savannah landscapes.', image: '/images/Bisate-Lodge-1.jpeg' },
    { id: 6, name: 'Kigali Serena Hotel', description: 'Luxury accommodation in the heart of the capital with elegant rooms, inspiring dining, and premium facilities for both business and leisure travelers.', image: '/images/serena.jpg' },
    { id: 7, name: 'Onomo Hotel Kigali', description: 'A modern, comfortably stylish stay offering excellent value, contemporary design, and a central location for exploring Kigali\'s business and cultural highlights.', image: '/images/onomo-hotel-kigali.jpg' },
    { id: 8, name: 'Four Points by Sheraton Kigali', description: 'A polished city retreat with intuitive service, comfortable rooms, and a convenient base for meetings, shopping, and cultural discovery.', image: '/images/hotel-exterior-daytime.jpg' },
  ],
  'visit-ke': [
    { id: 1, name: 'The Serena Hotel Nairobi', description: 'A luxury oasis in the heart of Kenya\'s capital, featuring world-class amenities, fine dining, and stunning gardens for a perfect base to explore Nairobi.', image: '/images/Kenya.jpg' },
    { id: 2, name: 'Fairmont The Norfolk', description: 'A historic luxury hotel with colonial charm, modern comfort, and excellent service. Perfect for experiencing Nairobi\'s sophisticated hospitality.', image: '/images/Kenya.jpg' },
    { id: 3, name: 'Maasai Mara Safari Lodge', description: 'An exclusive lodge offering prime views of the Mara, exceptional service, and world-class game viewing experiences in the heart of the savanna.', image: '/images/Kenya.jpg' },
  ],
  'visit-tz': [
    { id: 1, name: 'Four Seasons Safari Lodge Serengeti', description: 'Ultra-luxury lodge offering exceptional game viewing, gourmet dining, and personalized service in the heart of the Serengeti.', image: '/images/tanzania.jpg' },
    { id: 2, name: 'Zanzibar Palace Hotel', description: 'A stunning beachfront resort offering turquoise ocean views, world-class diving, and authentic Swahili hospitality on pristine island shores.', image: '/images/tanzania.jpg' },
    { id: 3, name: 'Kilimanjaro Hotel', description: 'Located at the base of Africa\'s highest peak, this hotel offers comfortable accommodation and is perfect for climbers preparing for their Kilimanjaro ascent.', image: '/images/tanzania.jpg' },
  ],
  'visit-gh': [
    { id: 1, name: 'Movenpick Ambassador Hotel Accra', description: 'A luxury beachfront hotel in Accra with world-class facilities, spa services, and easy access to the capital\'s attractions.', image: '/images/Ghana.jpg' },
    { id: 2, name: 'Cape Coast Castle Hotel', description: 'Historic hotel near the famous Cape Coast Castle, offering comfortable accommodation and proximity to important historical sites.', image: '/images/Ghana.jpg' },
    { id: 3, name: 'Kumasi Ashanti Royal Hotel', description: 'Elegant hotel in Kumasi combining traditional Ashanti design with modern luxury, ideal for cultural immersion and exploration.', image: '/images/Ghana.jpg' },
  ],
  'visit-za': [
    { id: 1, name: 'Twelve Apostles Hotel & Spa', description: 'Perched on the slopes of Table Mountain, this luxury hotel offers breathtaking views and world-class service in Cape Town.', image: '/images/Southafrica.jpg' },
    { id: 2, name: 'Kruger Shalati - Train on the Bridge', description: 'Unique luxury accommodation in Kruger National Park, offering exclusive game viewing and unforgettable safari experiences.', image: '/images/Southafrica.jpg' },
    { id: 3, name: 'Grande Roche Hotel', description: 'A boutique wine estate hotel in Paarl offering luxury accommodation, fine wines, and stunning vineyard views in the Winelands.', image: '/images/Southafrica.jpg' },
  ],
  'visit-ma': [
    { id: 1, name: 'La Mamounia', description: 'A legendary luxury palace hotel in Marrakech with lush gardens, world-class dining, and authentic Moroccan elegance.', image: '/images/Morroco.jpg' },
    { id: 2, name: 'Kasbah Tamdaght', description: 'A beautiful kasbah hotel in the Atlas Mountains offering traditional Moroccan hospitality and stunning mountain views.', image: '/images/Morroco.jpg' },
    { id: 3, name: 'Riad Dar Anika', description: 'An intimate boutique riad in Fes medina offering authentic Moroccan charm, personalized service, and cultural immersion.', image: '/images/Morroco.jpg' },
  ],
  'visit-ca': [
    { id: 1, name: 'Fairmont Banff Springs', description: 'A castle-like luxury hotel in Banff with stunning mountain views, world-class amenities, and access to the Canadian Rockies.', image: '/images/felipe-souza-LxqlBRpTBvc-unsplash.jpg' },
    { id: 2, name: 'Le Méridien Versailles', description: 'A elegant hotel in Montreal offering French-Canadian luxury, exceptional service, and prime access to the city\'s culture and attractions.', image: '/images/sens-hotel-montreal-pic-1.jpg' },
    { id: 3, name: 'Château Frontenac', description: 'An iconic historic hotel in Quebec City offering luxurious accommodation and commanding views of the St. Lawrence River.', image: '/images/clement-proust-mWcg6CsDS_g-unsplash.jpg' },
  ],
  'visit-us': [
    { id: 1, name: 'The Plaza Hotel', description: 'A legendary luxury hotel on Fifth Avenue in New York City offering iconic views of Central Park and world-class hospitality.', image: '/images/jen-dries-xtuW2_Yj2ao-unsplash.jpg' },
    { id: 2, name: 'Bellagio Las Vegas', description: 'A world-renowned luxury resort offering stunning fountains, fine dining, high-end shopping, and top entertainment on the Las Vegas Strip.', image: '/images/david-vives-4C30OtQ6gNQ-unsplash.jpg' },
    { id: 3, name: 'Grand Canyon Village Hotel', description: 'Located at the South Rim of the Grand Canyon, offering comfortable accommodation and direct access to one of Earth\'s natural wonders.', image: '/images/the-grand-hotel-at-the.jpg' },
  ],
  'visit-ug': [
    { id: 1, name: 'Bwindi Luxury Safari Lodge', description: 'An exclusive lodge near Bwindi Forest offering luxury accommodation, intimate gorilla trekking experiences, and world-class service.', image: '/images/uganda.jpg' },
    { id: 2, name: 'Kampala Serena Hotel', description: 'A luxury hotel in Uganda\'s capital offering elegant rooms, fine dining, spa services, and convenient access to the city\'s attractions.', image: '/images/uganda.jpg' },
    { id: 3, name: 'Kazinga Safari Lodge', description: 'A premium lodge on Lake Kazinga offering exceptional wildlife viewing, fine dining, and authentic safari experiences in Queen Elizabeth National Park.', image: '/images/uganda.jpg' },
  ],
  'visit-ng': [
    { id: 1, name: 'Lakowe Hotels', description: 'A luxury resort in Lagos offering stunning architecture, world-class amenities, fine dining, and a perfect escape from the city hustle.', image: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg' },
    { id: 2, name: 'Eko Hotels & Suites', description: 'A premium waterfront hotel in Lagos offering luxury accommodation, exceptional service, and commanding views of the Lagos lagoon.', image: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg' },
    { id: 3, name: 'The Banquet Hall Calabar', description: 'A luxury hotel in Calabar offering elegant accommodation and easy access to cultural festivals and historical attractions.', image: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg' },
  ],
  'visit-eg': [
    { id: 1, name: 'Oberoi Cairo', description: 'A luxury hotel on the Nile offering commanding views, world-class dining, and convenient access to Cairo\'s major attractions and museums.', image: '/images/egypt.jpg' },
    { id: 2, name: 'Sofitel Luxor', description: 'A luxury resort in Luxor offering views of the Nile and nearby temples, perfect for exploring the world\'s greatest open-air museum.', image: '/images/egypt.jpg' },
    { id: 3, name: 'Hilton Sharm Watania', description: 'A luxury beachfront resort in Sharm el-Sheikh offering world-class diving, snorkeling, and Red Sea water sports.', image: '/images/egypt.jpg' },
  ],
}

const COUNTRY_DB_SLUG_MAP = {
  'visit-ca': 'visit-ca',
  'visit-us': 'visit-us',
};

const CountryPage = ({ countrySlug, regionName = 'Africa' }) => {
  useReveal()
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState(null)
  const [tourSearchTerm, setTourSearchTerm] = useState('')

  // Public subdomain slugs are discover-*; data/DB keys are visit-* — translate for lookups
  const dataSlug = countrySlug.startsWith('discover-') ? `visit-${countrySlug.slice('discover-'.length)}` : countrySlug
  const data = COUNTRY_DATA[dataSlug] || {}
  const queryCountrySlug = COUNTRY_DB_SLUG_MAP[dataSlug] || dataSlug
  const country = useCountryBySlug(queryCountrySlug)
  const countryName = country?.name || data.name || countrySlug
  const heroImage = data.heroImage || ''
  const description = data.description || ''
  const highlights = data.highlights || []

  useEffect(() => { document.title = `${countryName} Tours | Forever Young Tours` }, [countryName])

  const idTours = useToursByCountry(country?._id)
  const nameTours = useToursByDestinationCountry(countryName)

  const mergedTours = useMemo(() => {
    const tours = [...(idTours || []), ...(nameTours || [])]
    const unique = new Map()
    tours.forEach((tour) => {
      if (tour && tour._id) {
        unique.set(tour._id, tour)
      }
    })
    return Array.from(unique.values())
  }, [idTours, nameTours])

  const isLoadingTours = idTours === undefined || nameTours === undefined
  const allTours = mergedTours

  const isTourForCountry = (tour) => {
    if (!tour) return false
    if (country?._id && tour.countryId) return tour.countryId === country._id
    const destinationText = [
      tour.destinationCountry, tour.destination,
      tour.destinationName, tour.destinationCity, tour.destinations,
    ].filter(Boolean).join(' ').toLowerCase()
    return destinationText.includes(countryName.toLowerCase())
  }

  const filteredTours = useMemo(() => {
    let tours = allTours.filter(t => t._id && typeof t._id === 'string')
    if (dataSlug === 'visit-ca' || dataSlug === 'visit-us') {
      tours = tours.filter(isTourForCountry)
    }
    if (activeCategory) tours = tours.filter(t => t.category === activeCategory)
    if (tourSearchTerm.trim()) {
      const term = tourSearchTerm.toLowerCase()
      tours = tours.filter(t =>
        t.name?.toLowerCase().includes(term) ||
        t.description?.toLowerCase().includes(term)
      )
    }
    return tours
  }, [allTours, activeCategory, tourSearchTerm, countrySlug, country?._id, countryName])

  const getTourHref = (id) => buildCountryTourUrl(countrySlug, id)

  const regions = COUNTRY_REGIONS[dataSlug] || []
  const culture = COUNTRY_CULTURE[dataSlug] || null
  const [cultureIdx, setCultureIdx] = useState(0)
  const food = COUNTRY_FOOD[dataSlug] || null
  const climate = COUNTRY_CLIMATE[dataSlug] || null
  const travelInfo = COUNTRY_TRAVEL_INFO[dataSlug] || null

  const gradient = 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)'

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <style>{`
        .cp-tours-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }
        .cp-highlights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .cp-travel-info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }
        .cp-content-cards {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }
        .cp-content-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          border: 2px solid rgba(14,165,233,0.1);
          box-shadow: 0 4px 18px rgba(14,165,233,0.08);
          transition: transform 0.25s, box-shadow 0.25s;
          display: flex;
          flex-direction: column;
        }
        .cp-content-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 40px rgba(14,165,233,0.14);
        }
        .cp-content-card-img {
          width: 100%;
          height: 150px;
          object-fit: cover;
          object-position: center;
        }
        .cp-content-card-body {
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .cp-content-card-title {
          margin: 0;
          font-size: 1rem;
          font-weight: 800;
          color: #0c1f32;
        }
        .cp-content-card-text {
          margin: 0;
          font-size: 0.92rem;
          color: #4b5563;
          line-height: 1.6;
        }
        .cp-section-pad { padding: 80px 24px; }
        .country-section-title {
          margin: 0;
          color: #0c1f32;
          font-family: ${FONT};
          font-size: clamp(2.05rem, 2.65vw, 2.8rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1.12;
        }
        .country-section-copy {
          margin: 10px 0 0;
          color: #587089;
          font-family: ${FONT};
          font-size: clamp(0.9rem, 1.15vw, 1.05rem);
          line-height: 1.72;
          max-width: 680px;
        }
        .cp-filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          margin-bottom: 40px;
        }
        .country-hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }
        @media (max-width: 768px) {
          .cp-section-pad { padding: 56px 16px; }
          .cp-filter-bar { gap: 6px; margin-bottom: 28px; }
        }
        @media (max-width: 640px) {
          .cp-tours-grid { grid-template-columns: 1fr; gap: 14px; }
          .cp-highlights-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
          .cp-travel-info-grid { grid-template-columns: 1fr; gap: 12px; }
          .cp-content-cards { grid-template-columns: 1fr; gap: 14px; }
        }
        @media (min-width: 641px) and (max-width: 1050px) {
          .cp-tours-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 420px) {
          .cp-section-pad { padding: 40px 14px; }
          .cp-highlights-grid { grid-template-columns: 1fr; }
        }
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <SubdomainNav label={countryName} showBackButton showCountryTabs countrySlug={countrySlug} activeTab="/" />

      {/* ── HERO ── */}
      <section
        style={{
          height: '100vh',
          minHeight: '580px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Background image */}
        {heroImage && (
          <div
            className="country-hero-bg"
            style={{
              backgroundImage: `url("${encodeURI(heroImage)}")`,
            }}
          />
        )}

        {/* Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(160deg, rgba(12,31,50,0.76) 0%, rgba(14,165,233,0.26) 100%)',
          }}
        />

        {/* ============================================================
      LARGE BACKGROUND COUNTRY NAME
      Added effect — sits behind the main hero content
      ============================================================ */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
            pointerEvents: 'none',
            userSelect: 'none',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              textAlign: 'center',
              transform: 'translateY(-2%)',
            }}
          >
            <span
              style={{
                display: 'block',
                fontFamily: FONT,
                fontSize: 'clamp(7rem, 22vw, 20rem)',
                fontWeight: 900,
                lineHeight: 0.78,
                letterSpacing: '-0.075em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                color: 'rgba(255,255,255,0.105)',
                textShadow: '0 6px 35px rgba(0,0,0,0.08)',
                filter: 'blur(0.15px)',
              }}
            >
              {countryName}
            </span>

            {/* Subtle fade for additional depth */}
            <div
              style={{
                position: 'absolute',
                left: '10%',
                right: '10%',
                bottom: '-20%',
                height: '45%',
                background:
                  'linear-gradient(to bottom, rgba(255,255,255,0.025), transparent)',
                filter: 'blur(18px)',
              }}
            />
          </div>
        </div>

        {/* ============================================================
      ORIGINAL CONTENT — KEPT THE SAME
      ============================================================ */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            textAlign: 'center',
            padding: '0 20px',
            maxWidth: '780px',
            margin: '0 auto',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '7px 18px',
              borderRadius: '9999px',
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.25)',
              marginBottom: '22px',
            }}
          >
            <MapPin size={12} style={{ color: '#7dd3fc' }} />

            <span
              style={{
                color: 'rgba(255,255,255,0.9)',
                fontSize: 'clamp(0.6rem, 1.5vw, 0.72rem)',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                fontFamily: FONT,
              }}
            >
              Forever Young Tours · {regionName}
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.7rem, 6.3vw, 4.95rem)',
              fontWeight: 900,
              color: 'white',
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
              marginBottom: '20px',
              textShadow: '0 4px 20px rgba(0,0,0,0.4)',
              fontFamily: FONT,
            }}
          >
            <span
              style={{
                fontWeight: 300,
                letterSpacing: '0.04em',
                fontFamily:
                  "'Copperplate Light', 'Copperplate Gothic Light', 'Copperplate', sans-serif",
              }}
            >
              Discover{' '}
            </span>

            <span style={{ whiteSpace: 'nowrap' }}>
              {countryName}
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(0.9rem, 2vw, 1.12rem)',
              color: 'rgba(255,255,255,0.88)',
              lineHeight: 1.68,
              marginBottom: '36px',
              maxWidth: '560px',
              margin: '0 auto 36px',
              fontFamily: FONT,
            }}
          >
            {description}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '28px' }}>
            <button
              type="button"
              onClick={() => {
                const section = document.getElementById('destination-type-section')
                if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '9999px',
                border: '1px solid rgba(255,255,255,0.5)',
                background: 'rgba(255,255,255,0.14)',
                color: 'white',
                fontWeight: 800,
                fontSize: '0.9rem',
                textDecoration: 'none',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
              }}
            >
              Explore categories
            </button>

            <Link
              to={`/subdomains/country/${countrySlug}/destinations`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '9999px',
                background: 'white',
                color: '#0369a1',
                fontWeight: 800,
                fontSize: '0.9rem',
                textDecoration: 'none',
                boxShadow: '0 10px 30px rgba(0,0,0,0.18)',
              }}
            >
              See {countryName} destinations
            </Link>
          </div>
        </div>

      </section>

     {/* ── DESTINATION TYPES ── */}
      <DestinationTypeSection navigate={navigate} countrySlug={countrySlug} tours={filteredTours} countryName={countryName} isLoading={isLoadingTours} />

      {/* ── CULTURE ── */}
      {culture && (
        <section className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(160deg, #fdf4ff 0%, #fae8ff 100%)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 48px)' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Culture & Heritage</span>
              <h2 className="country-section-title" style={{ marginBottom: '16px' }}>{countryName} Culture</h2>
              <p className="country-section-copy" style={{ maxWidth: '640px', margin: '0 auto' }}>Discover the traditions, stories, and heritage that shape {countryName}.</p>
            </div>
            <div className="reveal-item places-visit-feature culture-feature-layout">
              <div className="places-visit-content">
                <h3 className="places-visit-title">{culture.items[cultureIdx].title}</h3>
                <p className="places-visit-desc">{culture.items[cultureIdx].desc}</p>
                <div className="places-visit-actions">
                  <button className="places-visit-nav" type="button" onClick={() => setCultureIdx(index => Math.max(0, index - 1))} disabled={cultureIdx === 0} aria-label="Previous culture highlight"><ChevronLeft size={18} /></button>
                  <button className="places-visit-nav" type="button" onClick={() => setCultureIdx(index => Math.min(culture.items.length - 1, index + 1))} disabled={cultureIdx === culture.items.length - 1} aria-label="Next culture highlight"><ChevronRight size={18} /></button>
                </div>
              </div>
              <div className="places-visit-image">
                <img key={cultureIdx} className="culture-feature-image" src={getContentCardImage(dataSlug, 'culture', culture.items[cultureIdx].title)} alt={culture.items[cultureIdx].title} loading="lazy" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FOOD & DRINK ── */}
      {food && (
        <TasteCarousel dishes={food.dishes} countryName={countryName} getImage={title => getContentCardImage(dataSlug, 'food', title)} />
      )}

      {/* ── CLIMATE ── */}
      {climate && (
        <section className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(160deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 48px)' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Climate & Best Time</span>
              <h2 className="country-section-title" style={{ marginBottom: '16px' }}>When to Visit {countryName}</h2>
              <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '640px', margin: '0 auto', lineHeight: 1.72 }}>{climate.overview}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '18px', marginBottom: '28px' }}>
              {climate.seasons.map((season, i) => (
                <div key={i} className="reveal-item"
                  style={{ background: 'white', borderRadius: '16px', padding: 'clamp(18px, 3vw, 24px)', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 16px rgba(14,165,233,0.07)', transition: 'all 0.25s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.14)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.07)' }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{season.emoji}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT }}>{season.name}</h3>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', background: '#eff6ff', padding: '3px 10px', borderRadius: '9999px', whiteSpace: 'nowrap' }}>{season.months}</span>
                  </div>
                  <p style={{ fontSize: '0.83rem', color: '#587089', lineHeight: 1.62 }}>{season.desc}</p>
                </div>
              ))}
            </div>
            {/* Travel tip */}
            <div className="reveal-item" style={{ background: 'linear-gradient(135deg, #0c1f32, #0369a1)', borderRadius: '16px', padding: 'clamp(18px, 3vw, 26px)', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
              <div style={{ fontSize: '1.6rem', flexShrink: 0 }}>💡</div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'white', marginBottom: '6px', fontFamily: FONT }}>Packing Tip</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.65 }}>{climate.tip}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── TOP DESTINATIONS ── */}
      {PLACES_BY_COUNTRY[dataSlug] && (
        <PlacesToVisitSection 
          places={PLACES_BY_COUNTRY[dataSlug]}
          countryName={countryName}
          countrySlug={countrySlug}
        />
      )}

      {/* ── TRAVEL INFORMATION ── */}
      {travelInfo && (
        <CountryInfoCarousel
          countryName={countryName}
          items={Object.values(travelInfo).map(item => ({
            ...item,
            image: ({ Visa: '/images/visa.jpg', Currency: '/images/currency.jpg', Safety: '/images/police.jpg', Language: '/images/language.jpg', Health: '/images/vaccinee.jpg' })[item.title] || COUNTRY_DATA[dataSlug]?.heroImage || '/images/damian-patkowski-T-LfvX-7IVg-unsplash.jpg',
          }))}
        />
      )}

      

      {/* Tours removed for country subdomains (show destination types instead) */}

      {/* ── CTA ── */}
      <section className="reveal-section cp-section-pad" style={{ background: gradient, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '14px', fontFamily: FONT }}>Plan Your {countryName} Journey</h2>
          <p style={{ fontSize: 'clamp(0.92rem, 2vw, 1.05rem)', color: 'rgba(255,255,255,0.78)', marginBottom: '36px', lineHeight: 1.65 }}>
            Become a member to unlock exclusive pricing, early access, and private tours.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/membership" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(11px, 2vw, 14px) clamp(22px, 4vw, 32px)',
              borderRadius: '9999px', background: 'white', color: '#0369a1',
              fontWeight: 800, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
              textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)',
            }}>
              Become a Member <ArrowRight size={15} />
            </Link>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(11px, 2vw, 14px) clamp(22px, 4vw, 32px)',
              borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)',
              color: 'white', fontWeight: 700,
              fontSize: 'clamp(0.85rem, 2vw, 0.95rem)', textDecoration: 'none',
            }}>
              Custom Tour Request
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CountryPage
