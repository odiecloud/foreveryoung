import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import { useFeaturedTours, useFeaturedCountries, useRegionsWithCountries, useCountries, useRegions, useTours } from '../hooks/useApi'
import FeaturedDestination from '../components/FeaturedDestination'
import SearchBar from '../components/SearchBar'
import FeaturedOpportunities from '../components/FeaturedOpportunities'
import { CheckCircle, Zap, Globe, Star, ArrowRight, Briefcase, Lightbulb, Users, TrendingUp, MapPin, Clock, Search, Mountain, Ship, Building2, Leaf, Trophy, Mic2, Bus, Train, Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import { HiMap, HiFlag, HiBuildingOffice2, HiSparkles, HiGlobeAlt, HiTicket, HiTrophy, HiMicrophone, HiPresentationChartLine, HiTruck, HiUserCircle, HiShieldCheck, HiPhone } from 'react-icons/hi2'
import { GiJourney, GiEarthAfricaEurope } from 'react-icons/gi'
import { IoIosBoat } from 'react-icons/io'
import { PiFarmFill } from 'react-icons/pi'
import { MdAgriculture, MdFamilyRestroom } from 'react-icons/md'

const SvgAdventure = ({ size = 28, color = 'white' }) => (
  <svg width={size}
    height={size}
    viewBox="0 0 46.927 46.927" fill="#fcfcfc" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 47.85 47.85" xmlSpace="preserve"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M13.367,15.528l1.357,1.06l1.535-1.965h9.712l1.409,2.714l1.527-0.794l-1.204-2.32l3.346-3.764l-1.287-1.144l-3.188,3.586 H21.67l-0.067-6.928c0.145,0.092,0.315,0.145,0.499,0.143c0.373-0.004,0.69-0.229,0.834-0.548 c0.149,0.316,0.472,0.535,0.844,0.532c0.354-0.005,0.654-0.207,0.809-0.499c0.136,0.351,0.474,0.6,0.871,0.596 c0.373-0.004,0.689-0.229,0.835-0.548c0.148,0.316,0.471,0.535,0.843,0.532c0.512-0.006,0.923-0.426,0.918-0.937 c-0.001-0.039-0.008-0.076-0.013-0.114c0.004,0,0.007,0,0.011,0c-0.022-2.243-3.171-4.644-6.932-4.606 c-3.761,0.036-6.71,2.496-6.688,4.74c0.012,0,0.022,0,0.034-0.001c0.061,0.457,0.45,0.809,0.922,0.805 c0.373-0.004,0.69-0.229,0.834-0.548c0.15,0.316,0.472,0.535,0.845,0.531c0.353-0.004,0.653-0.206,0.808-0.498 c0.134,0.351,0.474,0.599,0.871,0.595c0.373-0.003,0.689-0.227,0.834-0.547c0.149,0.316,0.472,0.534,0.844,0.531 c0.183-0.002,0.351-0.058,0.493-0.15l0.067,6.919h-5.565L13.367,15.528z"></path> <path d="M34.4,23.772l0.517,0.857c0.026-0.018,2.763-1.633,4.828-0.56c1.313,0.685,2.568,0.894,3.614,0.894 c1.596,0,2.703-0.487,2.778-0.521l-0.412-0.912c-0.024,0.014-2.63,1.157-5.52-0.347C37.647,21.854,34.53,23.694,34.4,23.772z"></path> <path d="M43.731,36.641c-1.717,1.157-4.558,0.577-4.586,0.572l-0.206,0.979c0.064,0.015,0.842,0.173,1.862,0.173 c1.077,0,2.425-0.178,3.487-0.894c1.478-0.997,2.649,0.384,2.777,0.543l0.783-0.621C47.223,36.597,45.553,35.419,43.731,36.641z"></path> <path d="M39.334,41.753l0.5,0.864c2.296-1.325,3.346-0.16,3.386-0.114l0.772-0.636C43.93,41.792,42.399,39.985,39.334,41.753z"></path> <path d="M41.701,32.783l-0.215,0.978c0.246,0.054,0.464,0.077,0.66,0.077c0.587,0,0.978-0.202,1.306-0.373 c0.525-0.272,0.939-0.488,2.399,0.242l0.447-0.896c-1.773-0.886-2.519-0.643-3.308-0.235 C42.606,32.776,42.326,32.922,41.701,32.783z"></path> <path d="M46.078,25.728c0.056-1.991-3.498,4.366-3.498,4.366h4.879C47.459,30.094,46.025,27.719,46.078,25.728z"></path> <path d="M39.933,29.806c-0.492-2.425-2.271-3.919-4.654-3.919c-0.026,0-0.055,0-0.082,0l0.059,4 c0.358-0.011,0.611-0.008,0.758,0.713c0.512,2.526-2.088,8.81-7.693,11.085c-6.863,2.762-11.919,1.575-14.953,0.094 c-2.693-1.314-4.45-3.17-5.442-4.875l2.696-0.297c0,0-5.419-7.061-5.654-8.725C4.732,26.219,0.698,37.7,0.698,37.7l2.997-0.33 c1.34,3.261,4.211,6.193,7.916,8.004c2.666,1.302,5.621,1.952,8.714,1.952c3.076,0,6.29-0.645,9.493-1.933 C36.725,42.589,40.927,34.711,39.933,29.806z"></path> <path d="M2.786,5.607c-1.881,1.297-1.783,4.331-1.173,4.677c0.535,0.302,3.032-0.704,4.148-1.972l0.656,1.37L5.921,9.84 l0.796,1.665l-0.418,0.134l0.926,1.938l-0.401,0.128l1.018,2.128l-0.308,0.098l1.104,2.31l-0.58,0.185l1.282,2.685l-0.259,0.083 l0.99,2.072c-0.729,1.585-1.148,3.342-1.148,5.198c0,6.893,5.607,12.5,12.5,12.5s12.5-5.607,12.5-12.5 c0-1.779-0.379-3.472-1.054-5.005l1.149-1.522l-0.559-0.285l1.244-1.65l-0.381-0.192l1.071-1.42l-0.369-0.188l0.987-1.311 l-0.263-0.134l0.896-1.19l-0.274-0.139l0.772-1.026l-0.132-0.065l0.181-0.238c0.264,1.156,1.066,2.098,1.482,2.137 c0.551,0.049,1.747-2.024,0.855-3.46c0.774,0.674,1.829,1.459,2.043,0.959c0.188-0.433-0.102-1.582-0.714-2.312 c0.693-0.303,1.074-0.684,0.525-1.131c-0.607-0.498-1.354-0.257-2.021,0.197c0.349-0.734,0.419-1.559-0.355-2.223 c-0.654-0.563-0.993-0.219-1.155,0.462c-0.896-0.363-2.008-0.461-2.364-0.396c-0.556,0.098-0.288,0.877,0.817,1.784 c-1.59-0.294-3.09,1.207-2.965,1.67c0.109,0.404,1.856,1.137,3.054,1.071l-0.374,0.976l-0.326-0.165l-0.457,1.185l-0.273-0.139 l-0.53,1.377l-0.265-0.135l-0.583,1.516l-0.201-0.103l-0.634,1.644l-0.382-0.194l-0.734,1.909l-0.172-0.086l-0.102,0.263 c-1.202-1.575-2.766-2.86-4.569-3.723c-0.023-0.026-0.043-0.048-0.052-0.055l-0.021,0.021c-1.61-0.757-3.406-1.183-5.3-1.183 c-0.278,0-0.553,0.013-0.826,0.03l-0.001-0.001v0.001c-3.369,0.222-6.369,1.789-8.488,4.161l-0.496-2.862l-0.579,0.186 l-0.438-2.522l-0.563,0.179l-0.402-2.324l-0.4,0.128l-0.366-2.115l-0.418,0.134L8.128,9.14L7.93,9.204L7.856,8.781 c1.479,0.914,3.267,1.068,3.716,0.689c0.598-0.504-0.403-3.815-2.795-4.384c1.475-0.091,3.345-0.349,3.029-1.075 c-0.272-0.629-1.768-1.509-3.141-1.639c0.367-1.003,0.342-1.773-0.672-1.68C6.869,0.794,6.385,1.792,6.204,2.923 C5.773,1.824,4.977,0.916,3.51,1.015C2.27,1.098,2.297,1.788,2.854,2.646c-1.271,0.53-2.469,1.546-2.755,1.968 C-0.347,5.267,0.738,5.794,2.786,5.607z M36.765,12.807l-0.071,0.184l-0.269-0.138C36.544,12.846,36.657,12.834,36.765,12.807z M9.958,28.733c0.369-0.226,1.351-0.758,2.997-1.269c-0.012,0.332-0.024,0.662-0.024,1.012c0,0.551,0.019,1.073,0.048,1.58 c-1.557-0.467-2.546-0.959-3.019-1.229C9.958,28.795,9.958,28.764,9.958,28.733z M10.062,30.045 c0.662,0.327,1.65,0.736,3.001,1.113c0.141,1.379,0.383,2.571,0.673,3.601c-1.589-0.632-2.47-1.289-2.733-1.507 C10.541,32.251,10.218,31.175,10.062,30.045z M12.126,35.173c0.545,0.277,1.214,0.566,2.013,0.839 c0.283,0.778,0.583,1.429,0.869,1.959C13.891,37.214,12.917,36.265,12.126,35.173z M17.969,25.45 c-1.504,0.146-2.807,0.372-3.903,0.636c0.146-1.604,0.43-2.953,0.765-4.063c1.027-0.318,2.275-0.593,3.751-0.753 C18.319,22.449,18.095,23.831,17.969,25.45z M18.685,35.937c-1.466-0.16-2.713-0.434-3.744-0.751 c-0.339-1.028-0.633-2.279-0.81-3.758c1.104,0.253,2.397,0.469,3.896,0.604C18.177,33.559,18.413,34.853,18.685,35.937z M17.908,26.489c-0.029,0.618-0.052,1.256-0.052,1.935c0,0.916,0.032,1.769,0.086,2.567c-1.521-0.148-2.828-0.381-3.914-0.647 c-0.043-0.593-0.073-1.207-0.073-1.867c0-0.45,0.012-0.884,0.031-1.303C15.069,26.896,16.372,26.65,17.908,26.489z M16.934,39.021 c-0.202-0.23-0.879-1.075-1.539-2.63c1.025,0.268,2.22,0.484,3.585,0.608c0.42,1.366,0.871,2.303,1.193,2.866 C19.035,39.742,17.946,39.453,16.934,39.021z M21.606,26.3c0.733,0,1.413,0.024,2.068,0.062c0.042,0.704,0.071,1.437,0.071,2.225 c0,0.896-0.034,1.724-0.088,2.505c-0.698,0.042-1.427,0.07-2.215,0.07c-0.877,0-1.69-0.033-2.463-0.085 c-0.061-0.821-0.097-1.7-0.097-2.653c0-0.714,0.024-1.381,0.06-2.026C19.772,26.337,20.654,26.3,21.606,26.3z M19.01,25.364 c0.138-1.636,0.375-3.027,0.65-4.187c0.548-0.035,1.112-0.06,1.718-0.06c0.54,0,1.052,0.019,1.547,0.047 c0.282,1.145,0.526,2.53,0.673,4.159c-0.631-0.031-1.292-0.052-1.992-0.052C20.681,25.274,19.823,25.31,19.01,25.364z M23.569,32.13c-0.158,1.554-0.404,2.855-0.685,3.924c-0.444,0.021-0.906,0.036-1.389,0.036c-0.603,0-1.167-0.025-1.714-0.062 c-0.286-1.062-0.542-2.359-0.707-3.919c0.747,0.046,1.527,0.078,2.368,0.078C22.192,32.189,22.898,32.167,23.569,32.13z M21.368,39.841c-0.156-0.222-0.72-1.096-1.273-2.76c0.449,0.021,0.916,0.033,1.4,0.033c0.376,0,0.732-0.013,1.088-0.025 C22.104,38.575,21.609,39.464,21.368,39.841z M26.051,38.959c-1.093,0.482-2.273,0.803-3.513,0.922 c0.326-0.598,0.757-1.53,1.153-2.858c1.46-0.115,2.731-0.335,3.81-0.614C26.863,37.943,26.218,38.762,26.051,38.959z M23.974,35.974c0.267-1.091,0.497-2.391,0.64-3.917c1.617-0.137,2.987-0.371,4.133-0.646c-0.18,1.505-0.474,2.769-0.81,3.805 C26.859,35.543,25.547,35.824,23.974,35.974z M24.706,26.433c1.663,0.146,3.057,0.394,4.19,0.682 c0.02,0.401,0.03,0.813,0.03,1.244c0,0.693-0.032,1.338-0.077,1.958c-1.123,0.291-2.502,0.546-4.154,0.697 c0.048-0.759,0.075-1.565,0.075-2.428C24.771,27.826,24.744,27.118,24.706,26.433z M24.639,25.393 c-0.135-1.607-0.364-2.981-0.633-4.146c1.631,0.164,2.987,0.47,4.098,0.819c0.317,1.087,0.583,2.4,0.72,3.965 C27.662,25.757,26.276,25.525,24.639,25.393z M27.951,37.892c0.265-0.508,0.54-1.124,0.805-1.862 c0.758-0.259,1.401-0.534,1.929-0.802C29.929,36.26,29.005,37.161,27.951,37.892z M31.834,33.283 c-0.286,0.241-1.146,0.891-2.689,1.507c0.289-1.042,0.533-2.253,0.675-3.664c1.409-0.417,2.385-0.874,2.984-1.208 C32.653,31.105,32.32,32.237,31.834,33.283z M29.902,30.013c0.03-0.53,0.051-1.076,0.051-1.654c0-0.329-0.013-0.639-0.021-0.952 c1.591,0.496,2.533,1.021,2.925,1.271C32.626,28.839,31.689,29.44,29.902,30.013z M32.005,24.022 c0.455,1.08,0.747,2.245,0.85,3.462c-0.623-0.337-1.599-0.776-2.982-1.178c-0.105-1.461-0.315-2.73-0.587-3.815 C31.046,23.202,31.906,23.935,32.005,24.022z M30.926,22.047l-0.021,0.05c-0.533-0.277-1.184-0.57-1.973-0.845 c-0.278-0.856-0.582-1.566-0.875-2.144C29.182,19.908,30.152,20.904,30.926,22.047z M26.166,18.017 c0.284,0.353,0.939,1.27,1.543,2.857c-1.115-0.303-2.436-0.549-3.97-0.678c-0.406-1.457-0.854-2.495-1.19-3.153 C23.827,17.169,25.044,17.506,26.166,18.017z M21.184,16.993c0.055,0,0.108-0.003,0.163-0.004c0.25,0.421,0.787,1.444,1.293,3.134 c-0.408-0.018-0.825-0.03-1.262-0.03c-0.499,0-0.979,0.013-1.441,0.035C20.397,18.541,20.896,17.51,21.184,16.993z M16.805,17.962 c0.992-0.438,2.058-0.739,3.173-0.88c-0.337,0.689-0.757,1.722-1.137,3.128c-1.378,0.126-2.576,0.346-3.601,0.617 C15.897,19.136,16.595,18.214,16.805,17.962z M14.913,19.021c-0.301,0.58-0.617,1.305-0.911,2.186 c-0.868,0.3-1.579,0.621-2.141,0.924C12.672,20.909,13.71,19.854,14.913,19.021z M10.849,24.012l0.019,0.019 c0.016-0.016,0.879-0.82,2.767-1.581c-0.283,1.106-0.505,2.413-0.618,3.911c-1.405,0.406-2.4,0.849-3.024,1.173 C10.091,26.294,10.385,25.11,10.849,24.012z M6.072,7.901l0.122,0.256L5.783,8.29C5.895,8.16,5.994,8.031,6.072,7.901z"></path> </g> </g> </g>
  </svg>
)

const SvgAgroTours = ({ size = 28, color = 'white' }) => (
  <svg width={size}
    height={size}
    viewBox="0 0 46.927 46.927" fill="#fcfcfc" version="1.1" id="Icons" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" xmlSpace="preserve"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M29.9,16.5C29.7,16.2,29.4,16,29,16c-2.2,0-4.3,1-5.6,2.8L22.5,20c-1.1,1.3-2.8,2-4.5,2h-3c-0.6,0-1-0.4-1-1s0.4-1,1-1h1.9 c1.6,0,3.1-1.3,3.1-2.9c0,0,0-0.1,0-0.1c0-0.5-0.5-1-1-1h0v-5.1c3.9-0.5,7-3.9,7-7.9c0-0.6-0.4-1-1-1c-2.4,0-4.5,1.1-6,2.7V2 c0-0.6-0.4-1-1-1s-1,0.4-1,1v5.7C15.5,6.1,13.4,5,11,5c-0.6,0-1,0.4-1,1c0,4.1,3.1,7.4,7,7.9V16h-4.1c-3.6,0-6.5,1.6-8.1,4.2 l-2.7,4.2c-0.2,0.3-0.2,0.7,0,1l3,5c0.1,0.2,0.4,0.4,0.6,0.5c0.1,0,0.1,0,0.2,0c0.2,0,0.4-0.1,0.6-0.2c3.8-2.5,8.2-3.8,12.7-3.8 c3.3,0,6.3-1.8,7.9-4.7l2.7-4.8C30,17.2,30,16.8,29.9,16.5z"></path> </g></svg>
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
  <svg width={size} height={size} fill="#fcfcfc" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M323 816q11-18 25-40-22-35-55-85-3-4-7-7-1-1-.5-2t1.5-2q32-15 51-46-15-32-15-68 0-29 10-56-22-30-57.5-41.5t-71 0-57 41.5-21.5 67q0 33 19 61t49 42q1 1 1 2t-1 2q-4 3-6 7-44 65-66 102-9 15-9 25 0 21 37.5 36t89.5 15q34 0 68-8 1-20 15-45zm323 18q-28-48-81-126-3-5-8-9-1-1-1-2.5t2-2.5q37-18 60.5-52.5T642 566q0-38-19.5-70.5t-52-51.5-71-19-71 19-51.5 51.5-19 70.5q0 41 23.5 75.5T442 694q2 0 2 1.5t-1 2.5q-5 5-9 10-53 79-80 126-11 19-11 31 0 17 21 31.5t57 23 79 8.5 79-8.5 57-23 21-31.5q0-12-11-31zm206-672h-36v70q0 29-20.5 49.5T746 302H348v8q1 12 10 20t21 8h328l69 68q4 5 9.5 2.5t5.5-8.5l-4-62h65q13 0 22.5-9t9.5-23V194q0-13-9.5-22.5T852 162zM746 99H147q-13 0-22 9t-9 22v102q0 12 9 21.5t22 9.5h66l-13 83q-1 6 4.5 8.5t9.5-1.5l92-90h440q13 0 22-9t9-22V130q0-13-9-22t-22-9zm132 694q-23-39-65-102-3-4-7-7-1-1-1-2t1-2q30-14 49-42t19-61q0-37-22-67t-57-41.5-70.5 0T668 510q9 27 9 56 0 36-15 68 19 30 51 46 1 1 1.5 2t-.5 2q-4 3-7 7-34 51-55 85 14 22 25 40 14 25 15 45 34 8 68 8 52 0 89.5-15t37.5-36q0-10-9-25z"></path></g></svg>
)

const SvgMotorcoach = ({ size = 28, color = 'white' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color }}>
    <path fill="currentColor" d="M25,18c-3.9,0-7,3.1-7,7s3.1,7,7,7s7-3.1,7-7S28.9,18,25,18z M28.8,24.8l-3.5,1.2C25.2,26,25.1,26,25,26 c-0.2,0-0.4-0.1-0.6-0.2C24.2,25.6,24,25.3,24,25v-4c0-0.6,0.4-1,1-1s1,0.4,1,1v2.6l2.2-0.7c0.5-0.2,1.1,0.1,1.3,0.6 C29.6,24,29.3,24.6,28.8,24.8z" />
    <path fill="currentColor" d="M16,25c0-5,4-9,9-9c1.1,0,2.1,0.2,3,0.5V9.6l2,1V15c0,0.6,0.4,1,1,1s1-0.4,1-1v-5c0-0.4-0.2-0.7-0.6-0.9L28,7.4V6 c0-2.8-2.2-5-5-5H9C6.2,1,4,3.2,4,6v1.4L0.6,9.1C0.2,9.3,0,9.6,0,10v5c0,0.6,0.4,1,1,1s1-0.4,1-1v-4.4l2-1V23c0,0.9,0.4,1.7,1,2.2 V27c0,1.7,1.3,3,3,3h2c1.7,0,3-1.3,3-3v-1h3.1C16,25.7,16,25.3,16,25z M13,21.2c-0.1,0.5-0.5,0.8-1,0.8c-0.1,0-0.2,0-0.2,0l-4-1 c-0.5-0.1-0.9-0.7-0.7-1.2c0.1-0.5,0.7-0.9,1.2-0.7l4,1C12.8,20.2,13.1,20.7,13,21.2z M6,14.3V6c0-1.7,1.3-3,3-3h14c1.7,0,3,1.3,3,3 v8.3C19.5,16.5,12.5,16.5,6,14.3z" />
  </svg>
)
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCoverflow, Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/navigation'
import { buildCountryPageUrl } from '../utils/subdomain'

const SLUG_MAP = {
  'Rwanda': 'discover-rw', 'Kenya': 'discover-ke', 'Ghana': 'discover-gh',
  'Morocco': 'discover-ma', 'Tanzania': 'discover-tz', 'South Africa': 'discover-za',
  'Uganda': 'discover-ug', 'Nigeria': 'discover-ng', 'Egypt': 'discover-eg',
  'Africa': 'africa', 'Caribbean': 'caribbean', 'Europe': 'europe',
  'Asia': 'asia', 'North America': 'north-america', 'South America': 'south-america',
  'Oceania': 'oceania',
}
const COUNTRY_SLUGS = new Set(['discover-rw','discover-ke','discover-gh','discover-ma','discover-tz','discover-za','discover-ug','discover-ng','discover-eg'])
const AVAILABLE_COUNTRIES = new Set(['Rwanda', 'United States', 'Canada'])
const FONT = "'Inter', system-ui, sans-serif"
const CONTINENT_IMAGES = {
  africa:          '/images/damian-patkowski-T-LfvX-7IVg-unsplash.jpg',
  asia:            '/images/christian-joudrey-9bdt03k4ujw-unsplash.jpg',
  oceania:         '/images/philip-davis-D36S9FOHl-g-unsplash.jpg',
  caribbean:       '/images/stlucia.jpg',
  'central-america': '/images/costarica.jpg',
  europe:          '/images/joss-woodhead-3wFRlwS91yk-unsplash.jpg',
  'middle-east':   '/images/abdulrhman-alkhnaifer-kUANvJwGN4M-unsplash.jpg',
  'north-america': '/images/sophia-simoes-caxORE4n3ic-unsplash.jpg',
  'south-america': '/images/lisanto-D-zjBZPoWGk-unsplash.jpg',
}

const getDestinationHref = (name) => {
  const countrySlug = {
    Rwanda: 'discover-rw',
    Kenya: 'discover-ke',
    Ghana: 'discover-gh',
    Morocco: 'discover-ma',
    Tanzania: 'discover-tz',
    'South Africa': 'discover-za',
    Uganda: 'discover-ug',
    Nigeria: 'discover-ng',
    Egypt: 'discover-eg',
    Canada: 'discover-ca',
    'United States': 'discover-us',
  }[name]

  if (countrySlug) return buildCountryPageUrl(countrySlug)

  const slug = SLUG_MAP[name]
  if (!slug) return `/tours/all`
  return `/discover/${slug}`
}

const NAVBAR_CONTINENTS = [
  { label: 'Africa',          slug: 'africa' },
  { label: 'Asia',            slug: 'asia' },
  { label: 'Asia Pacific',    slug: 'oceania' },
  { label: 'Caribbean',       slug: 'caribbean' },
  { label: 'Central America', slug: 'central-america' },
  { label: 'Europe',          slug: 'europe' },
  { label: 'Middle East',     slug: 'middle-east' },
  { label: 'North America',   slug: 'north-america' },
  { label: 'South America',   slug: 'south-america' },
]

const CONTINENT_DESCS = {
  africa: 'From the Serengeti to Cape Town, explore wildlife, vibrant cultures, and luxury safari stays across the continent.',
  asia: 'Ancient temples, bustling megacities, and dramatic landscapes await from the Himalayas to island paradises.',
  oceania: 'Ocean adventures, island escapes, and rich cultural journeys across Australia, New Zealand, and the Pacific.',
  caribbean: 'Sun-soaked islands, turquoise seas, and beachfront luxury across the Caribbean.',
  'central-america': 'Rainforests, volcanoes, and coastal charm through Central America’s most inspiring destinations.',
  europe: 'Iconic cities, timeless history, and scenic escapes across Europe’s distinctive regions.',
  'middle-east': 'Luxury, ancient wonders, and desert adventures in the Middle East’s most compelling destinations.',
  'north-america': 'From national parks to vibrant cities, North America delivers bold landscapes and unforgettable journeys.',
  'south-america': 'Rainforests, mountains, and iconic culture combine for unforgettable travel through South America.',
}

const DEST_TYPES = [
  { label: 'Adventure Tours',     value: 'adventure_tours' },
  { label: 'Cultural Tours',      value: 'cultural_tours' },
  { label: 'City Breaks',         value: 'city_break_tours' },
  { label: 'Agro Tours',          value: 'agro_tours' },
  { label: 'Cruises',             value: 'cruises_tours' },
  { label: 'Sports Tourism',      value: 'sports_tours' },
  { label: 'Conferences & Expos', value: 'conference_tours' },
  { label: 'Motorcoach Tours',    value: 'motorcoach_tours' },
  { label: 'Rail Tours',          value: 'rail_tours' },
]

const ALL_HOME_DESTINATIONS = [
  { name: 'United States', continent: 'north-america' },
  { name: 'Canada',        continent: 'north-america' },
  { name: 'Rwanda',        continent: 'africa' },
  { name: 'Kenya',         continent: 'africa' },
  { name: 'Tanzania',      continent: 'africa' },
  { name: 'Ghana',         continent: 'africa' },
  { name: 'South Africa',  continent: 'africa' },
  { name: 'Morocco',       continent: 'africa' },
  { name: 'Uganda',        continent: 'africa' },
  { name: 'Nigeria',       continent: 'africa' },
  { name: 'Egypt',         continent: 'africa' },
  { name: 'Jamaica',       continent: 'caribbean' },
  { name: 'Colombia',      continent: 'south-america' },
  { name: 'Japan',         continent: 'asia' },
  { name: 'France',        continent: 'europe' },
  { name: 'UAE',           continent: 'middle-east' },
  { name: 'Costa Rica',    continent: 'central-america' },
  { name: 'Australia',     continent: 'oceania' },
  { name: 'Brazil',        continent: 'south-america' },
  { name: 'Senegal',       continent: 'africa' },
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

const DestinationTypeSection = ({ navigate }) => {
  const [destIdx, setDestIdx] = useState(0)
  const [visibleCount, setVisibleCount] = useState(6)
  const toursRaw = useTours('active')
  const isLoading = toursRaw === undefined

  // Real per-category tour counts from the live API — recomputed whenever the tour data
  // changes, so the numbers grow automatically as tours are added.
  const destCounts = useMemo(() => {
    const counts = {}
    DESTINATION_TYPE_ITEMS.forEach(item => { counts[item.value] = 0 })
    ;(toursRaw || []).forEach(tour => {
      if (!tour) return
      const cat = normaliseDestCat(tour.category)
      if (cat && cat in counts) counts[cat] += 1
    })
    return counts
  }, [toursRaw])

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
    <section style={{ background: '#f8fafc', padding: '36px 0 40px' }}>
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
            <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.5rem,2vw,2.2rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.02em', margin: 0, textAlign: 'center' }}>Explore by Destination Type</h2>
            <p style={{ maxWidth: '720px', fontFamily: FONT, color: '#475569', fontSize: '1rem', lineHeight: 1.7, margin: '10px auto 0', textAlign: 'center' }}>Find your perfect travel style from our curated categories.</p>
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
                  onClick={() => navigate(`/tours/all?category=${item.value}`)}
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
                  {isLoading ? '…' : `${destCounts[item.value] || 0} ${destCounts[item.value] === 1 ? 'tour' : 'tours'}`}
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
            const Icon = featureIconMap[feature.icon] || H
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

const Home = () => {
  const navigate = useNavigate()
  const featuredToursRaw = useFeaturedTours()
  const featuredTours = featuredToursRaw ?? []
  const featuredCountries = useFeaturedCountries() ?? []
  const regionsWithCountries = useRegionsWithCountries('active') ?? []
  const countries = useCountries('active') ?? []
  const regions   = useRegions('active')   ?? []

  // Hero search
  const [heroTab, setHeroTab] = useState('search')
  const [heroSearch, setHeroSearch] = useState('')
  const [heroContinent, setHeroContinent] = useState('')
  const [heroCountry, setHeroCountry] = useState('')
  const [heroDate, setHeroDate] = useState('')
  const [selectedContinentSlug, setSelectedContinentSlug] = useState('africa')

  const selectedContinent = useMemo(() => {
    return NAVBAR_CONTINENTS.find(c => c.slug === selectedContinentSlug) || NAVBAR_CONTINENTS[0]
  }, [selectedContinentSlug])

  const selectedContinentCountries = useMemo(() => {
    return ALL_HOME_DESTINATIONS.filter(item => item.continent === selectedContinentSlug)
      .map(item => item.name)
      .slice(0, 4)
  }, [selectedContinentSlug])

  const heroCountryList = useMemo(() => {
    if (!heroContinent) return ALL_HOME_DESTINATIONS.map(d => d.name)
    return ALL_HOME_DESTINATIONS.filter(d => d.continent === heroContinent).map(d => d.name)
  }, [heroContinent])

  // Map continent slug → featuredTabs region value
  const CONTINENT_TO_REGION = {
    'africa':          'Africa',
    'asia':            'Asia',
    'oceania':         'Asia',
    'caribbean':       'Caribbean',
    'central-america': 'Americas',
    'europe':          'Europe',
    'middle-east':     'Middle East',
    'north-america':   'Americas',
    'south-america':   'Americas',
  }

  const featuredDestRef = useRef(null)
  const tourCatRef = useRef(null)
  const [searchHighlightCountry, setSearchHighlightCountry] = useState(null)

  // Shared lookup maps (mirrors GlobalSearch)
  const COUNTRY_PATH_MAP = {
    Rwanda: buildCountryPageUrl('discover-rw'),
    Kenya: buildCountryPageUrl('discover-ke'),
    Tanzania: buildCountryPageUrl('discover-tz'),
    Ghana: buildCountryPageUrl('discover-gh'),
    'South Africa': buildCountryPageUrl('discover-za'),
    Morocco: buildCountryPageUrl('discover-ma'),
    Uganda: buildCountryPageUrl('discover-ug'),
    Nigeria: buildCountryPageUrl('discover-ng'),
    Egypt: buildCountryPageUrl('discover-eg'),
    Canada: buildCountryPageUrl('discover-ca'),
    'United States': buildCountryPageUrl('discover-us'),
  }
  const CONTINENT_PATH_MAP = {
    'africa': '/discover/africa', 'asia': '/discover/asia', 'oceania': '/discover/oceania',
    'caribbean': '/discover/caribbean', 'central-america': '/discover/central-america',
    'europe': '/discover/europe', 'middle-east': '/discover/middle-east',
    'north-america': '/discover/north-america', 'south-america': '/discover/south-america',
  }
  const CONTINENT_NAME_MAP = {
    'Africa': 'africa', 'Asia': 'asia', 'Asia Pacific': 'oceania', 'Caribbean': 'caribbean',
    'Central America': 'central-america', 'Europe': 'europe', 'Middle East': 'middle-east',
    'North America': 'north-america', 'South America': 'south-america', 'Oceania': 'oceania',
  }
  const TOUR_TYPE_MAP = {
    'adventure': 'adventure_tours', 'cultural': 'cultural_tours', 'city break': 'city_break_tours',
    'agro': 'agro_tours', 'cruise': 'cruises_tours', 'cruises': 'cruises_tours',
    'sports': 'sports_tours', 'conference': 'conference_tours', 'motorcoach': 'motorcoach_tours',
    'rail': 'rail_tours',
  }

  const handleHeroSearch = (e) => {
    e.preventDefault()

    // 1. Country dropdown selected
    if (heroCountry) {
      const path = COUNTRY_PATH_MAP[heroCountry]
      if (path) { window.location.assign(path); return }
      const dest = ALL_HOME_DESTINATIONS.find(d => d.name.toLowerCase() === heroCountry.toLowerCase())
      if (dest) { window.location.assign(CONTINENT_PATH_MAP[dest.continent] || '/tours/all'); return }
    }

    // 2. Continent dropdown selected
    if (heroContinent) {
      navigate(`/discover/${heroContinent}`)
      return
    }

    // 3. Free-text: resolve against known countries, continents, tour types
    const q = heroSearch.trim()
    if (q) {
      const ql = q.toLowerCase()

      // Exact country name match
      const countryMatch = Object.keys(COUNTRY_PATH_MAP).find(k => k.toLowerCase() === ql)
      if (countryMatch) { window.location.assign(COUNTRY_PATH_MAP[countryMatch]); return }

      // Partial country name match
      const partialCountry = Object.keys(COUNTRY_PATH_MAP).find(k => k.toLowerCase().includes(ql) || ql.includes(k.toLowerCase()))
      if (partialCountry) { window.location.assign(COUNTRY_PATH_MAP[partialCountry]); return }

      // Continent name match
      const continentKey = Object.keys(CONTINENT_NAME_MAP).find(k => k.toLowerCase() === ql)
      if (continentKey) { navigate(`/discover/${CONTINENT_NAME_MAP[continentKey]}`); return }

      // Tour type keyword match
      const tourTypeKey = Object.keys(TOUR_TYPE_MAP).find(k => ql.includes(k))
      if (tourTypeKey) { navigate(`/tours/all?category=${TOUR_TYPE_MAP[tourTypeKey]}`); return }
    }

    // 4. Fallback → AllTours with search query
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    navigate(`/tours/all?${params.toString()}`)
  }
  const [selectedRegion, setSelectedRegion] = useState('Africa')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [heroVideoReady, setHeroVideoReady] = useState(false)
  const heroVideoRef = useRef(null)
  // Continent carousel refs and state
  const contCarouselRef = useRef(null)
  const [contCarouselIdx, setContCarouselIdx] = useState(0)
  const [contVisible, setContVisible] = useState(5)
  const maxContIndex = useMemo(() => Math.max(0, NAVBAR_CONTINENTS.length - contVisible), [contVisible])

  useEffect(() => {
    const vid = heroVideoRef.current
    if (!vid) return

    const finishReady = () => setHeroVideoReady(true)
    const tryPlay = async () => {
      try {
        vid.currentTime = 0
        await vid.play()
      } catch (err) {
        // Autoplay may fail in some environments; proceed to show the ready state anyway.
      } finally {
        finishReady()
      }
    }

    if (vid.readyState >= 2) {
      tryPlay()
    } else {
      vid.addEventListener('loadeddata', tryPlay, { once: true })
      vid.addEventListener('canplay', finishReady, { once: true })
    }

    return () => {
      vid.removeEventListener('loadeddata', tryPlay)
      vid.removeEventListener('canplay', finishReady)
    }
  }, [])

  const heroImages = [
    '/images/aj-robsin-BuQ1RZckYW4-unsplash.jpg',
    '/images/pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg',
    '/images/nathalie-lays-lG-n5lAr_dA-unsplash.jpg',
  ]
  const [heroBgIdx, setHeroBgIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setHeroBgIdx(i => (i + 1) % heroImages.length), 5000)
    return () => clearInterval(t)
  }, [heroImages.length])

  const premiumCarouselImages = [
    '/images/rohit-varma-fMie92h_Hg0-unsplash.jpg',
    '/images/justin-lane-fzsJesR92jE-unsplash.jpg',
    '/images/karl-paul-baldacchino-88GJt1cCKKs-unsplash.jpg',
  ]
  const [premiumImageIndex, setPremiumImageIndex] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setPremiumImageIndex(i => (i + 1) % premiumCarouselImages.length), 5200)
    return () => clearInterval(t)
  }, [premiumCarouselImages.length])

  const handleContPrev = () => setContCarouselIdx(i => Math.max(0, i - 1))
  const handleContNext = () => setContCarouselIdx(i => Math.min(maxContIndex, i + 1))

  useEffect(() => {
    setContCarouselIdx(i => Math.min(i, maxContIndex))
  }, [maxContIndex])

  useEffect(() => {
    const updateVisible = () => setContVisible(5)
    updateVisible()
    window.addEventListener('resize', updateVisible)
    return () => window.removeEventListener('resize', updateVisible)
  }, [])

  const featuredTabs = [
    { label: 'Africa',       value: 'Africa' },
    { label: 'Caribbean',    value: 'Caribbean' },
    { label: 'Americas',     value: 'Americas' },
    { label: 'Asia',         value: 'Asia' },
    { label: 'Europe',       value: 'Europe' },
    { label: 'Middle East',  value: 'Middle East' },
  ]

  const whyChooseUs = [
    { title: 'Trade', desc: 'Access international markets, connect with global suppliers, and expand your business network across continents', img: 'wolfgang-weiser-V7mYpUD1q3o-unsplash.jpg', href: '/solutions/trade' },
    { title: 'Business Opportunities', desc: 'Discover vetted partnerships, enterprise collaborations, and growth strategies through immersive business travel', img: 'charles-forerunner-3fPXt37X6UQ-unsplash.jpg', href: '/solutions/business-opportunities' },
    { title: 'Investment', desc: 'Evaluate real estate, project funding, and portfolio opportunities while experiencing destinations firsthand', img: 'aidan-tottori-J-38P6-oIeQ-unsplash.jpg', href: '/solutions/investment' },
    { title: 'Manufacturing', desc: 'Explore production facilities, meet suppliers, and develop manufacturing partnerships with premium quality assurance', img: 'ant-rozetsky-SLIFI67jv5k-unsplash.jpg', href: '/solutions/manufacturing' },
    { title: 'Careers', desc: 'Network with global professionals, attend conferences, and unlock international career advancement opportunities', img: 'alex-kotliarskyi-QBpZGqEMsKg-unsplash.jpg', href: '/careers' },
    { title: 'Partnerships', desc: 'Build strategic alliances with world-class brands, destinations, and service providers to grow together globally', img: 'rock-staar-NzIV4vOBA7s-unsplash.jpg', href: '/partnerships' }
  ]

  const testimonials = [
    { name: 'Aline M.', country: 'Rwanda', trip: 'Rwanda Signature Circuit', quote: 'Perfectly organized and deeply meaningful. Every detail was handled with care — from the gorilla trekking permits to the lodge transfers. I felt supported the entire journey and came home a different person.', rating: 5 },
    { name: 'David K.', country: 'United Kingdom', trip: 'Morocco Cultural Journey', quote: 'Culture, comfort, and a smooth itinerary. The guides were exceptional — knowledgeable, warm, and genuinely passionate about sharing their country. Exactly what I wanted from a premium travel experience.', rating: 5 },
    { name: 'Sophie T.', country: 'United States', trip: 'Caribbean Cruise Escape', quote: 'Effortless luxury from start to finish. The planning was flawless, the community of fellow travelers was incredible, and the destinations exceeded every expectation. Already planning my next trip.', rating: 5 }
  ]

  const economicGatewayItems = [
    { title: 'Trade Opportunities', desc: 'Connect with global suppliers and markets', icon: Briefcase },
    { title: 'Investment Opportunities', desc: 'Access vetted investment projects', icon: TrendingUp },
    { title: 'Manufacturing Partnerships', desc: 'Identify production opportunities', icon: Lightbulb },
    { title: 'Business Expansion', desc: 'Enter new markets through our networks', icon: Users }
  ]

  return (
    <div>
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
        @keyframes spin { from{transform:rotate(34deg)} to{transform:rotate(394deg)} }
        @keyframes fadeInOut { 0%{opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{opacity:0} }
        .home-hero-section { height:calc(100vh + 64px); min-height:764px; }
        @media(max-width:1024px){.home-hero-section{height:auto!important;min-height:664px!important;}}
        @media(max-width:768px){.home-hero-section{height:auto!important;min-height:unset!important;}}
        @media(max-width:480px){.home-hero-section{height:auto!important;min-height:unset!important;}}
        @media(max-width:640px){
          .hero-search-wrap { margin-top: 20px !important; }
          .hero-text-wrap { margin-bottom: 16px !important; }
        }
        @media(min-width:641px) and (max-width:1023px){
          .hero-search-wrap { margin-top: 16px !important; }
          .hero-text-wrap { margin-bottom: 14px !important; }
        }

        /* Search card */
        .hsc-card{background:white;border-radius:16px;box-shadow:0 20px 60px rgba(15,23,42,0.18);overflow:hidden;max-width:1100px;margin:0 auto;}
        .hsc-tabs{display:flex;border-bottom:1px solid #e5e7eb;}
        .hsc-tab{padding:14px 24px;font-family:Inter,sans-serif;font-size:0.88rem;font-weight:600;color:#64748b;border:none;background:transparent;cursor:pointer;border-bottom:2px solid transparent;transition:all 0.18s;white-space:nowrap;}
        .hsc-tab.active{color:#0369a1;border-bottom-color:#0369a1;background:#f0f9ff;}
        .hsc-body{padding:20px 24px 16px;}
        .hsc-row{display:flex;gap:0;align-items:stretch;}
        .hsc-field{flex:1;min-width:0;border-right:1px solid #e5e7eb;padding:0 16px;}
        .hsc-field:first-child{padding-left:0;}
        .hsc-field label{display:block;font-family:Inter,sans-serif;font-size:0.7rem;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;}
        .hsc-field input,.hsc-field select{width:100%;border:none;outline:none;font-family:Inter,sans-serif;font-size:0.9rem;color:#0c1f32;background:transparent;padding:0;}
        .hsc-field input::placeholder{color:#94a3b8;}
        .hsc-field select{color:#0c1f32;cursor:pointer;}
        .hsc-field select option{color:#0c1f32;}
        .hsc-search-btn{flex-shrink:0;padding:0 28px;border:none;border-radius:0 0 0 0;background:linear-gradient(135deg,#0ea5e9,#0369a1);color:white;font-family:Inter,sans-serif;font-weight:800;font-size:0.9rem;cursor:pointer;display:flex;align-items:center;gap:8px;transition:opacity 0.18s;}
        .hsc-search-btn:hover{opacity:0.9;}
        .hsc-stats{display:flex;gap:28px;padding:12px 24px 14px;border-top:1px solid #f1f5f9;flex-wrap:wrap;}
        .hsc-stat{display:flex;align-items:center;gap:8px;}
        .hsc-stat-icon{color:#0369a1;flex-shrink:0;}
        .hsc-stat-text strong{display:block;font-family:Inter,sans-serif;font-size:0.88rem;font-weight:800;color:#0c1f32;line-height:1.2;}
        .hsc-stat-text span{font-family:Inter,sans-serif;font-size:0.72rem;color:#64748b;}
        @media(max-width:768px){
          .hsc-row{flex-direction:column;gap:12px;}
          .hsc-field{border-right:none;border-bottom:1px solid #e5e7eb;padding:0 0 12px;}
          .hsc-field:last-of-type{border-bottom:none;}
          .hsc-search-btn{border-radius:10px;padding:12px;justify-content:center;margin-top:8px;}
          .hsc-stats{gap:16px;}
          .hsc-tab{padding:12px 16px;font-size:0.8rem;}
        }
      `}</style>

      {/* HERO */}
      <section style={{ minHeight: '760px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', marginTop: '-88px', paddingTop: '88px', paddingBottom: 'clamp(24px, 5vw, 60px)' }}>
        {/* Switching background images */}
        {heroImages.map((src, i) => (
          <div key={src} style={{ position: 'absolute', inset: 0, transition: 'opacity 1.2s ease-in-out', opacity: heroBgIdx === i ? 1 : 0, zIndex: 1 }}>
            <img src={src} alt="" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ))}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 2 }} />
        <div className="max-w-6xl w-full relative" style={{ padding: '0 24px', margin: '0 auto', zIndex: 3 }}>
          <div style={{ maxWidth: '760px', marginBottom: '32px' }} className="hero-text-wrap">
            <h1 className="font-black text-white mb-4" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.7rem)', lineHeight: 1.05, letterSpacing: '-0.02em', textShadow: '0 16px 36px rgba(15,23,42,0.28)' }}>
              Discover 10,000+ <span style={{ color: '#7dd3fc' }}>Destinations</span> Across All Continents
            </h1>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.88)', lineHeight: 1.6, margin: 0 }}>
              Your worldwide journey begins here. Explore cities, cultures, adventures and experiences that last a lifetime.
            </p>
          </div>

          <div className="tours-hero-search hero-search-wrap" style={{ marginTop: '36px', marginLeft: 0 }}>
            <style>{`
              .tours-hero-search { max-width: 1120px; margin: 0 auto; }
              .tours-search-card { background: linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(236,249,255,0.88) 40%, rgba(217,235,255,0.8) 100%); border-radius: 28px; padding: 28px 30px; box-shadow: 0 42px 128px rgba(14,165,233,0.14); border: 1px solid rgba(190,219,255,0.92); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); position: relative; overflow: hidden; animation: floatSearchCard 10s ease-in-out infinite alternate; }
              .tours-search-card::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at top left, rgba(255,255,255,0.88), rgba(255,255,255,0) 42%), radial-gradient(circle at 85% 18%, rgba(56,189,248,0.18), rgba(56,189,248,0) 22%), linear-gradient(180deg, rgba(255,255,255,0.45), rgba(255,255,255,0)); pointer-events: none; }
              .tours-search-row { display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap; position: relative; z-index: 1; }
              .tours-search-card * { position: relative; z-index: 1; }
              @keyframes floatSearchCard { from { transform: translateY(0px); } to { transform: translateY(-6px); } }
              .tours-search-field { flex: 1; min-width: 140px; }
              .tours-search-field label { display: block; margin-bottom: 6px; font-size: 0.75rem; font-weight: 700; color: #334155; text-transform: uppercase; letter-spacing: 0.04em; font-family: Inter, sans-serif; }
              .tours-search-field input,
              .tours-search-field select { width: 100%; padding: 12px 14px; border-radius: 14px; border: 1px solid #d1d5db; font-size: 0.92rem; font-family: Inter, sans-serif; outline: none; background: white; box-shadow: inset 0 1px 2px rgba(15,23,42,0.05); }
              .tours-search-field input::placeholder { color: #94a3b8; }
              .tours-search-btn { flex-shrink: 0; padding: 12px 28px; border: none; border-radius: 14px; background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%); color: white; font-weight: 800; font-size: 0.95rem; font-family: Inter, sans-serif; cursor: pointer; transition: transform .2s ease, box-shadow .2s ease; white-space: nowrap; align-self: flex-end; }
              .tours-search-btn:hover { transform: translateY(-1px); box-shadow: 0 14px 26px rgba(14,165,233,0.25); }
              .tours-search-summary { margin-top: 20px; display: flex; gap: 12px; flex-wrap: wrap; }
              .tours-search-stat { background: #f8fafc; border-radius: 12px; border: 1px solid rgba(226,232,240,0.85); padding: 12px 16px; text-align: center; flex: 1; min-width: 80px; }
              .tours-search-stat strong { display: block; font-size: 1.1rem; color: #0f172a; margin-bottom: 4px; line-height: 1.05; }
              .tours-search-stat span { display: block; color: #64748b; font-size: 0.78rem; line-height: 1.5; }
              @media (max-width: 640px) {
                .tours-search-summary { display: flex; gap: 6px; margin-top: 10px; }
                .tailor-made-stat { display: none; }
                .tours-search-stat { padding: 7px 4px; min-width: 0; }
                .tours-search-stat strong { font-size: 0.82rem; }
                .tours-search-stat span { font-size: 0.62rem; }
                .tours-search-card { padding: 16px 14px; border-radius: 18px; animation: none; }
                .tours-search-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; align-items: end; }
                .tours-search-btn { grid-column: 1 / -1; width: 100%; padding: 11px; font-size: 0.9rem; border-radius: 12px; }
                .tours-search-field input, .tours-search-field select { padding: 9px 10px; font-size: 0.82rem; border-radius: 10px; }
                .tours-search-field label { font-size: 0.65rem; margin-bottom: 4px; }
              }
              @media (min-width: 641px) and (max-width: 1023px) {
                .tours-search-card { padding: 18px 20px; border-radius: 20px; animation: none; }
                .tours-search-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: end; }
                .tours-search-btn { grid-column: 1 / -1; width: 100%; padding: 11px; font-size: 0.9rem; border-radius: 12px; }
                .tours-search-field input, .tours-search-field select { padding: 10px 12px; font-size: 0.88rem; border-radius: 12px; }
                .tours-search-summary { gap: 8px; margin-top: 14px; }
                .tours-search-stat { padding: 8px 6px; }
                .tours-search-stat strong { font-size: 0.9rem; }
                .tours-search-stat span { font-size: 0.68rem; }
              }
              @media (max-width: 768px) {
                .tours-search-card { padding: 18px 16px; border-radius: 20px; }
                .tours-search-row { flex-direction: column; gap: 10px; }
                .tours-search-field { min-width: 0; width: 100%; }
                .tours-search-field input, .tours-search-field select { padding: 11px 12px; font-size: 0.88rem; border-radius: 12px; }
                .tours-search-btn { width: 100%; padding: 12px; font-size: 0.9rem; border-radius: 12px; }
                .tours-search-summary { gap: 8px; }
                .tours-search-stat { padding: 10px 8px; min-width: 60px; }
                .tours-search-stat strong { font-size: 0.95rem; }
                .tours-search-stat span { font-size: 0.7rem; }
              }
            `}</style>

            <div className="tours-search-card" style={{ marginLeft: 0, maxWidth: '100%' }}>
              <form onSubmit={handleHeroSearch}>
                <div className="tours-search-row">
                  <div className="tours-search-field" style={{ flex: '1.4' }}>
                    <label>Where do you want to go?</label>
                    <input type="text" placeholder="Search destinations, countries..." value={heroSearch} onChange={e => setHeroSearch(e.target.value)} />
                  </div>
                  <div className="tours-search-field">
                    <label>Continent</label>
                    <select value={heroContinent} onChange={e => { setHeroContinent(e.target.value); setHeroCountry('') }}>
                      <option value="">All Continents</option>
                      {NAVBAR_CONTINENTS.map(c => <option key={c.slug} value={c.slug}>{c.label}</option>)}
                    </select>
                  </div>
                  <div className="tours-search-field">
                    <label>Country</label>
                    <select value={heroCountry} onChange={e => setHeroCountry(e.target.value)}>
                      <option value="">All Countries</option>
                      {heroCountryList.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="tours-search-btn">Search</button>
                </div>
              </form>
              <div className="tours-search-summary">
                <div className="tours-search-stat"><strong translate="no">10,000+</strong><span>Destinations</span></div>
                <div className="tours-search-stat"><strong translate="no">195+</strong><span>Countries</span></div>
                <div className="tours-search-stat"><strong translate="no">7</strong><span>Continents</span></div>
                <div className="tours-search-stat"><strong translate="no">25+</strong><span>Destination Types</span></div>
                <div className="tours-search-stat tailor-made-stat"><strong>Tailor Made</strong><span>Just for You</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE BY DESTINATION TYPE */}
      <DestinationTypeSection navigate={navigate} />

      {/* EXPLORE BY CONTINENT */}
      <section ref={contCarouselRef} className="px-6" style={{ padding: '36px 0 0', background: '#fff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div className="cont-header">
            <div className="cont-head-text">
              <h2 style={{ fontSize: 'clamp(1.5rem,2vw,2.2rem)', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, letterSpacing: '-0.02em', margin: 0, textAlign: 'center' }}>Explore by Continent</h2>
              <p style={{ maxWidth: '720px', color: '#475569', fontSize: '1rem', lineHeight: 1.7, margin: '10px auto 0', textAlign: 'center' }}>Browse curated continents and discover the regions that match your next adventure, all from one easy scroll.</p>
            </div>
            <div className="cont-nav-control" style={{ display: 'flex', gap: '8px', justifySelf: 'end', flexShrink: 0 }}>
              <button
                className="cont-nav-btn"
                onClick={handleContPrev}
                disabled={contCarouselIdx === 0}
                aria-label="Previous continent"
              ><ChevronLeft size={16} /></button>
              <button
                className="cont-nav-btn"
                onClick={handleContNext}
                disabled={contCarouselIdx >= maxContIndex}
                aria-label="Next continent"
              ><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
        <style>{`
          .cont-header { position: relative; display: block; margin-bottom: 32px; }
          .cont-head-text { margin: 0 auto; max-width: 720px; text-align: center; padding: 0 48px; }
          .cont-nav-control { position: absolute; right: 24px; top: 50%; transform: translateY(-50%); display: flex; gap: 8px; }
          .cont-track { display: flex; gap: 14px; transition: transform 0.4s cubic-bezier(0.22,1,0.36,1); }
          .cont-card { flex: 0 0 calc((100% - 4 * 14px) / 5); border-radius: 18px; overflow: hidden; position: relative; height: 160px; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 4px 18px rgba(0,0,0,0.14); }
          .cont-card:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0,0,0,0.2); }
          .cont-nav { display: flex; justify-content: center; gap: 12px; margin-top: 24px; }
          .cont-nav-btn { width: 36px; height: 36px; display: inline-flex; align-items: center; justify-content: center; border-radius: 9999px; border: 1.5px solid #cbd5e1; background: white; color: #0c1f32; cursor: pointer; transition: background 0.15s, border-color 0.15s, box-shadow 0.15s; box-shadow: 0 2px 8px rgba(15,23,42,0.08); }
          .cont-nav-btn:hover:not(:disabled) { background: #f0f9ff; border-color: #7dd3fc; box-shadow: 0 4px 12px rgba(14,165,233,0.15); }
          .cont-nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }
          .cont-nav-btn svg { width: 16px; height: 16px; }
          @media (max-width: 1024px) { .cont-card { height: 150px; } }
          @media (max-width: 768px) { .cont-card { height: 140px; } }
          @media (max-width: 480px) { .cont-card { height: 120px; } }
          /* Strong mobile rules: stack header and center nav buttons */
          @media (max-width: 640px) {
            .cont-header { position: static !important; text-align: center !important; }
            .cont-head-text { padding: 0 24px !important; }
            .cont-nav-control, .cont-nav { position: static !important; transform: none !important; justify-self: center !important; margin-top: 12px !important; width: 100% !important; display: flex !important; justify-content: center !important; gap: 8px !important; }
            .cont-nav-btn { margin: 0 6px !important; }
          }
        `}</style>
        <div style={{ padding: '0 0 24px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', overflow: 'hidden', position: 'relative' }}>
            <div className="cont-track"
              style={{ transform: `translateX(calc(-${contCarouselIdx} * (calc((100% - ${(contVisible - 1)} * 14px) / ${contVisible}) + 14px)))` }}
            >
              {NAVBAR_CONTINENTS.map(cont => {
                const img = CONTINENT_IMAGES[cont.slug]
                return (
                  <div
                    key={cont.slug}
                    className="cont-card"
                    onClick={() => navigate(`/discover/${cont.slug}`)}
                  >
                    {img ? <img src={img} alt={cont.label} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)' }} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.12) 55%)' }} />
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 14px 14px' }}>
                      <p style={{ color: 'white', fontWeight: 900, fontSize: '1rem', fontFamily: FONT, margin: 0, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>{cont.label}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>



      

      {/* WHAT WE DO SECTION - SPLIT LAYOUT */}
      <section className="py-24 px-6 reveal-section" style={{ background: '#ffffff' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* LEFT SIDE - TEXT CONTENT */}
            <div className="reveal-item">
              <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.1, letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '24px' }}>
                Premium Travel Experiences Designed for You
              </h2>
              
              <div style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', lineHeight: 1.8, marginBottom: '16px' }}>
                <p style={{ marginBottom: '16px' }}>
                 Forever Young Tours provides premium, curated travel through exclusive partnerships with elite resorts and vetted global destinations. Their expert team handles all logistics and personalized itineraries, ensuring a seamless experience for luxury, culture, or business travel. By blending high-end comfort with authentic exploration, they remove the stress of planning so you can focus on making memories and unlocking new opportunities.
                </p>
              </div>
            </div>

            {/* RIGHT SIDE - IMAGE CAROUSEL */}
            <div className="reveal-item">
              <div className="rounded-3xl overflow-hidden group transition-all hover:shadow-2xl relative" style={{ boxShadow: '0 10px 40px rgba(14, 165, 233, 0.12)', height: '400px' }}>
                {premiumCarouselImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Premium Travel Experience ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: premiumImageIndex === idx ? 1 : 0,
                      transition: 'opacity 1s ease-in-out',
                      borderRadius: '24px'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* WHY FOREVER YOUNG TOURS SECTION - UNIQUE SPLIT DESIGN */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(160deg, #f0fdf4 0%, #dcfce7 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.1, letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
              Why Choose Forever Young Tours?
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6, maxWidth: '600px', margin: '0 auto' }}>
              Discover the unique advantages that set us apart in global travel experiences
            </p>
          </div>

          {/* 3-col card grid — same structure as Featured Tours cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-section">
            {whyChooseUs.map((reason, idx) => (
              <div
                key={idx}
                className="reveal-item group"
                style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}
              >
                {/* Image */}
                <div style={{ height: '185px', position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={`/images/${reason.img}`}
                    alt={reason.title}
                    className="group-hover:scale-105 transition-transform duration-500"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.25) 0%,transparent 60%)' }} />
                </div>
                {/* Body */}
                <div style={{ padding: '20px 22px 22px' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', lineHeight: 1.35, fontFamily: 'Inter, sans-serif' }}>{reason.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.58, marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
                    {reason.desc}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <Link
                      to={reason.href}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: 'Inter, sans-serif' }}
                    >
                      Explore <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS SECTION */}
      <section ref={featuredDestRef} className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-7xl mx-auto">

          {/* SECTION HEADER */}
          <div className="text-center mb-14 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>Featured Destinations</h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, maxWidth: '700px', margin: '0 auto' }}>Explore handpicked destinations across Africa and beyond, curated for unforgettable adventures</p>
          </div>

          {/* Region Tabs — pill bar with underline active indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '48px' }} className="reveal-item">
            <div style={{ display: 'inline-flex', background: 'white', borderRadius: '9999px', padding: '6px 8px', boxShadow: '0 2px 16px rgba(14,165,233,0.10)', border: '1px solid rgba(14,165,233,0.12)', gap: '2px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {featuredTabs.map(tab => {
                const isActive = selectedRegion === tab.value
                return (
                  <button
                    key={tab.value}
                    onClick={() => { setSelectedRegion(tab.value); setSearchHighlightCountry(null) }}
                    style={{
                      position: 'relative',
                      padding: '8px 22px',
                      borderRadius: '9999px',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 'clamp(0.78rem, 2vw, 0.9rem)',
                      fontWeight: isActive ? 700 : 500,
                      cursor: 'pointer',
                      border: 'none',
                      background: 'transparent',
                      color: isActive ? '#0369a1' : '#374151',
                      transition: 'color 0.2s',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {tab.label}
                    {isActive && (
                      <span style={{ position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)', width: '28px', height: '3px', borderRadius: '9999px', background: 'linear-gradient(90deg, #0ea5e9, #0369a1)', display: 'block' }} />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Country Cards */}
          {(() => {
            const staticCountries = {
              Africa: [
                { name: 'Rwanda',       img: 'Rwanda.jpg',      desc: 'Land of a thousand hills — gorillas, culture, and breathtaking landscapes.', href: buildCountryPageUrl('discover-rw') },
                { name: 'Kenya',        img: 'Kenya.jpg',       desc: 'Safari capital of the world — the Maasai Mara and coastal paradise.', href: buildCountryPageUrl('discover-ke') },
                { name: 'Ghana',        img: 'Ghana.jpg',       desc: 'Gateway to West Africa — rich history, vibrant culture, warm hospitality.', href: buildCountryPageUrl('discover-gh') },
                { name: 'Morocco',      img: 'Morroco.jpg',     desc: 'Where the Sahara meets the Atlantic — ancient medinas and golden dunes.', href: buildCountryPageUrl('discover-ma') },
                { name: 'Tanzania',     img: 'tanzania.jpg',    desc: 'Serengeti, Kilimanjaro, and Zanzibar — Africa\'s crown jewel.', href: buildCountryPageUrl('discover-tz') },
              ],
              Caribbean: [
                { name: 'Jamaica',         img: 'jamaica.jpg',         desc: 'Reggae rhythms, Blue Mountains, and white-sand beaches at Negril and Montego Bay.', href: '/discover/caribbean' },
                { name: 'Barbados',        img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80', desc: 'Sophisticated island charm — coral-fringed beaches, rum distilleries, and vibrant culture.', href: '/discover/caribbean' },
                { name: 'The Bahamas',     img: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80', desc: '700+ islands of crystal-clear turquoise water, friendly sharks, and world-class diving.', href: '/discover/caribbean' },
                { name: 'Trinidad & Tobago', img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', desc: 'Carnival capital — steelpan birthplace, leatherback turtles, and exotic birdlife.', href: '/discover/caribbean' },
                { name: 'Cuba',            img: 'https://images.unsplash.com/photo-1500759285222-a95626b934cb?auto=format&fit=crop&w=800&q=80', desc: 'Vintage cars, vibrant salsa, colonial Havana, and unspoiled beaches — unlike anywhere else.', href: '/discover/caribbean' },
                { name: 'St. Lucia',       img: 'omar-eagle-bG_xVUDGiQw-unsplash.jpg', desc: 'Dramatic Piton peaks, lush rainforest, volcanic beaches, and world-class honeymoon resorts.', href: '/discover/caribbean' },
              ],
              Europe: [
                { name: 'France',      img: '/images/paris.jpg', desc: 'From the Eiffel Tower to Provence lavender fields — romance, cuisine, and timeless elegance.', href: '/discover/europe' },
                { name: 'Italy',       img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80', desc: 'The Colosseum, the Amalfi Coast, Venetian canals, and the finest cuisine in the world.', href: '/discover/europe' },
                { name: 'Spain',       img: 'https://images.unsplash.com/photo-1543785734-4b6e564642f8?auto=format&fit=crop&w=800&q=80', desc: 'Flamenco, Gaudí, tapas culture, and sun-drenched beaches along the Costa del Sol.', href: '/discover/europe' },
                { name: 'Greece',      img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', desc: 'Santorini sunsets, ancient Athens, turquoise Aegean waters, and 6,000 islands to discover.', href: '/discover/europe' },
                { name: 'Portugal',    img: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=800&q=80', desc: 'Fado music, azulejo tiles, golden Algarve beaches, and Europe\'s westernmost cliffs.', href: '/discover/europe' },
                { name: 'Switzerland', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80', desc: 'Alpine peaks, pristine lakes, chocolate, watches, and the world\'s most breathtaking train journeys.', href: '/discover/europe' },
              ],
              Asia: [
                { name: 'Japan',     img: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80', desc: 'Cherry blossoms, ancient temples, bullet trains, and the perfect blend of tradition and ultramodernity.', href: '/discover/asia' },
                { name: 'Thailand',  img: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80', desc: 'Golden temples, floating markets, tropical islands, and legendary street food culture.', href: '/discover/asia' },
                { name: 'India',     img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80', desc: 'The Taj Mahal, Rajasthani palaces, backwaters of Kerala, and a billion stories waiting to be discovered.', href: '/discover/asia' },
                { name: 'Vietnam',   img: 'https://images.unsplash.com/photo-1557750255-c76072a7aad1?auto=format&fit=crop&w=800&q=80', desc: 'Ha Long Bay limestone karsts, ancient Hoi An lantern town, and pho so good it changes your life.', href: '/discover/asia' },
                { name: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', desc: 'Bali\'s rice terraces and temples, Komodo dragons, and 17,000 islands of tropical paradise.', href: '/discover/asia' },
              ],
              'Middle East': [
                { name: 'UAE',          img: '/images/UAE.jpg', desc: 'Dubai\'s futuristic skyline, Abu Dhabi\'s grand mosques, and luxury desert safari experiences.', href: '/discover/middle-east' },
                { name: 'Jordan',       img: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=800&q=80', desc: 'Petra\'s rose-red rock temples, Dead Sea float, Wadi Rum desert, and ancient biblical history.', href: '/discover/middle-east' },
                { name: 'Oman',         img: '/images/oman.jpg', desc: 'Dramatic desert landscapes, pristine beaches, ancient forts, and authentic Arabian hospitality.', href: '/discover/middle-east' },
                { name: 'Qatar',         img: '/images/qatar.jpg', desc: 'a wealthy, highly developed sovereign Arab state in West Asia, occupying a peninsula on the northeastern coast of the Arabian Peninsula.', href: '/discover/middle-east' },
                { name: 'Saudi Arabia', img: 'middleeast.jpg', desc: 'AlUla\'s ancient tombs, Red Sea diving, modern Riyadh, and the birthplace of Islam opening to tourism.', href: '/discover/middle-east' },
              ],
              Americas: [
                { name: 'United States', img: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=800&q=80', desc: 'From New York City to the Grand Canyon, Yellowstone to New Orleans — a continent within a country.', href: '/discover/north-america' },
                { name: 'Canada',        img: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80', desc: 'Banff\'s turquoise lakes, Niagara Falls, multicultural Toronto, and the Northern Lights in the Yukon.', href: '/discover/north-america' },
                { name: 'Mexico',        img: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80', desc: 'Ancient Mayan temples, Tulum beaches, vibrant Mexico City culture, and the world\'s best mezcal.', href: '/discover/north-america' },
                { name: 'Brazil',        img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80', desc: 'The Amazon rainforest, Rio Carnival, Iguazu Falls, and the world\'s most passionate football culture.', href: '/discover/south-america' },
                { name: 'Peru',          img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80', desc: 'Machu Picchu\'s lost citadel, the Sacred Valley, Lake Titicaca, and ancient Inca civilisation.', href: '/discover/south-america' },
                { name: 'Argentina',     img: 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=800&q=80', desc: 'Patagonian glaciers, Buenos Aires tango, Mendoza wine country, and the dramatic Andes mountains.', href: '/discover/south-america' },
                { name: 'Colombia',      img: 'colombia.jpg', desc: 'Colonial Cartagena, coffee country highlands, emerald Caribbean coast, and vibrant salsa culture.', href: '/discover/south-america' },
                { name: 'Costa Rica',    img: 'lisanto-D-zjBZPoWGk-unsplash.jpg', desc: 'Pristine rainforests, incredible biodiversity, active volcanoes, and the world\'s happiest people.', href: '/discover/central-america' },
                { name: 'Panama',        img: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80', desc: 'The Panama Canal, San Blas Islands paradise, cloud forests, and vibrant Panama City skyline.', href: '/discover/central-america' },
              ],
            }

            const countries = staticCountries[selectedRegion] || []

            const CardContent = ({ country, titleSize = '1.25rem', showFullDesc = false }) => {
              const isAvailable = AVAILABLE_COUNTRIES.has(country.name)
              return (
                <>
                  <img
                    src={country.img?.startsWith('http') ? country.img : country.img?.startsWith('/') ? country.img : `/images/${country.img}`}
                    alt={country.name}
                    loading="lazy"
                    decoding="async"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.12) 55%, transparent 100%)' }} />
                  {!isAvailable && (
                    <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '5px 12px', display: 'flex', alignItems: 'center', gap: '4px', zIndex: 10 }}>
                      <span style={{ color: 'white', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.05em', fontFamily: FONT }}>COMING SOON</span>
                    </div>
                  )}
                  {!isAvailable && (
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)', transition: 'background 0.3s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5 }} className="home-coming-soon-overlay">
                      <div style={{ textAlign: 'center', color: 'white', opacity: 0, transition: 'opacity 0.3s ease' }} className="home-coming-soon-text">
                        <div style={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: FONT }}>Coming Soon</div>
                        <div style={{ fontSize: '0.7rem', opacity: 0.85, fontFamily: FONT, marginTop: '3px' }}>Tours launching soon</div>
                      </div>
                    </div>
                  )}
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 22px' }}>
                    <h3 style={{ fontSize: titleSize, fontWeight: 900, color: 'white', fontFamily: FONT, marginBottom: '6px', letterSpacing: '-0.02em', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                      {country.name}
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.88)', fontFamily: FONT, lineHeight: 1.5, marginBottom: '14px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: showFullDesc ? 3 : 2, WebkitBoxOrient: 'vertical' }}>
                      {country.desc}
                    </p>
                    <a
                      href={isAvailable ? (country.href || getDestinationHref(country.name)) : undefined}
                      onClick={(e) => {
                        e.stopPropagation()
                        if (!isAvailable) e.preventDefault()
                      }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 16px', borderRadius: '9999px', background: isAvailable ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)', border: isAvailable ? '1px solid rgba(255,255,255,0.35)' : '1px solid rgba(255,255,255,0.15)', color: isAvailable ? 'white' : '#ccc', fontSize: '0.8rem', fontWeight: 700, fontFamily: FONT, textDecoration: 'none', transition: 'background 0.2s', cursor: isAvailable ? 'pointer' : 'default', pointerEvents: isAvailable ? 'auto' : 'none' }}
                      onMouseEnter={e => isAvailable && (e.currentTarget.style.background = 'rgba(255,255,255,0.32)')}
                      onMouseLeave={e => isAvailable && (e.currentTarget.style.background = 'rgba(255,255,255,0.18)')}
                    >
                      {isAvailable ? 'Explore' : 'Coming Soon'}
                      {isAvailable && <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>}
                    </a>
                  </div>
                </>
              )
            }

            // If a specific country was searched, show only that card full-width
            if (searchHighlightCountry) {
              const match = countries.find(c => c.name.toLowerCase() === searchHighlightCountry.toLowerCase())
              if (match) {
                return (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                      <p style={{ fontFamily: FONT, fontSize: '0.9rem', color: '#0369a1', fontWeight: 600, margin: 0 }}>
                        Showing result for <strong>{match.name}</strong>
                      </p>
                      <button
                        onClick={() => setSearchHighlightCountry(null)}
                        style={{ fontFamily: FONT, fontSize: '0.82rem', fontWeight: 700, color: '#64748b', background: 'white', border: '1.5px solid #e2e8f0', borderRadius: '9999px', padding: '6px 16px', cursor: 'pointer' }}
                      >
                        ✕ Show all
                      </button>
                    </div>
                    <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 32px rgba(0,0,0,0.14)', minHeight: '480px', cursor: 'pointer' }}
                      onClick={() => match.href && (window.location.href = match.href)}>
                      <CardContent country={match} titleSize="2.2rem" showFullDesc />
                    </div>
                  </>
                )
              }
              // Country not in this region — show a not-found message
              return (
                <div style={{ textAlign: 'center', padding: '48px 0' }}>
                  <p style={{ fontFamily: FONT, fontSize: '1rem', color: '#587089', marginBottom: '16px' }}>
                    No destination found for <strong>{searchHighlightCountry}</strong> in this region.
                  </p>
                  <button
                    onClick={() => setSearchHighlightCountry(null)}
                    style={{ fontFamily: FONT, fontSize: '0.88rem', fontWeight: 700, color: 'white', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', border: 'none', borderRadius: '9999px', padding: '10px 24px', cursor: 'pointer' }}
                  >
                    Show all destinations
                  </button>
                </div>
              )
            }

            // ALL REGIONS: featured (left tall) + 2x2 grid (right)
            const [featured, ...rest] = countries
            return (
              <>
                <style>{`
                  .region-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                  .region-right { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                  .region-featured { position: relative; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 32px rgba(0,0,0,0.14); grid-row: span 2; min-height: 540px; cursor: pointer; }
                  .region-small { position: relative; border-radius: 16px; overflow: hidden; box-shadow: 0 6px 20px rgba(0,0,0,0.12); height: 260px; cursor: pointer; }
                  .region-featured:hover .home-coming-soon-overlay { background: rgba(0,0,0,0.45) !important; }
                  .region-featured:hover .home-coming-soon-text { opacity: 1 !important; }
                  .region-small:hover .home-coming-soon-overlay { background: rgba(0,0,0,0.45) !important; }
                  .region-small:hover .home-coming-soon-text { opacity: 1 !important; }
                  @media (max-width: 640px) {
                    .region-grid { grid-template-columns: 1fr !important; }
                    .region-right { grid-template-columns: 1fr !important; }
                    .region-featured { min-height: 300px !important; grid-row: span 1 !important; }
                    .region-small { height: 220px !important; }
                  }
                  @media (max-width: 768px) and (min-width: 641px) {
                    .region-right { grid-template-columns: 1fr 1fr !important; }
                    .region-featured { min-height: 400px !important; }
                    .region-small { height: 200px !important; }
                  }
                `}</style>
                <div className="region-grid">
                  <div className="region-featured reveal-item group" onClick={() => {
                    if (AVAILABLE_COUNTRIES.has(featured.name) && featured.href) {
                      window.location.href = featured.href
                    }
                  }}>
                    <CardContent country={featured} titleSize="2rem" showFullDesc />
                  </div>
                  <div className="region-right">
                    {rest.slice(0, 4).map((country) => (
                      <div key={country.name} className="region-small reveal-item group" onClick={() => {
                        if (AVAILABLE_COUNTRIES.has(country.name) && country.href) {
                          window.location.href = country.href
                        }
                      }}>
                        <CardContent country={country} titleSize="1.1rem" />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )
          })()}
        </div>
      </section>

      {/* FEATURED TOURS SECTION */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
              Featured Tours
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6 }}>
              Discover our most popular curated travel experiences and exclusive resort destinations
            </p>
          </div>
          
          {featuredTours === undefined ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '60px 20px' }}>
              <LoadingSpinner size="sm" text="Loading featured tours..." />
            </div>
          ) : featuredTours && Array.isArray(featuredTours) && featuredTours.length > 0 ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                {featuredTours.slice(0, 3).map((tour) => (
                  <TourCardHome key={tour._id || tour.id} tour={tour} />
                ))}
              </div>

              <div className="text-center">
                <a
                  href="/tours/all"
                  className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                    boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
                  }}
                >
                  Explore All Tours
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p style={{ fontSize: '1rem', color: '#587089', fontFamily: 'Inter, sans-serif', marginBottom: '16px' }}>
                No featured tours available at this time
              </p>
              <a
                href="/tours/all"
                className="inline-flex items-center gap-2 py-3 px-6 rounded-full text-white font-bold transition-all hover:shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)'
                }}
              >
                Browse All Tours
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* TESTIMONIALS SECTION — editorial, no cards */}
      <section className="py-24 px-6 reveal-section" style={{ background: '#ffffff', overflow: 'hidden' }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal-item" style={{ marginBottom: '64px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f0f9ff', color: '#0369a1', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>Traveler Reviews</span>
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '0', maxWidth: '520px' }}>
              Voices from the Journey
            </h2>
          </div>

          <style>{`
            .testimonial-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0; }
            .testimonial-item { padding: 0 40px 0 0; border-right: 1px solid #e5e7eb; }
            .testimonial-item:last-child { border-right: none; padding-right: 0; padding-left: 40px; }
            .testimonial-item:nth-child(2) { padding: 0 40px; }
            @media (max-width: 768px) {
              .testimonial-row { grid-template-columns: 1fr; gap: 48px; }
              .testimonial-item { border-right: none !important; border-bottom: 1px solid #e5e7eb; padding: 0 0 48px 0 !important; }
              .testimonial-item:last-child { border-bottom: none; padding-bottom: 0 !important; }
            }
          `}</style>

          <div className="testimonial-row reveal-section">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-item reveal-item">
                {/* Stars */}
                <div style={{ display: 'flex', gap: '3px', marginBottom: '20px' }}>
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} style={{ color: '#f59e0b', fill: '#f59e0b' }} />
                  ))}
                </div>
                {/* Quote mark */}
                <div style={{ fontSize: '4rem', lineHeight: 0.8, color: '#bae6fd', fontFamily: 'Georgia, serif', marginBottom: '16px', userSelect: 'none' }}>&ldquo;</div>
                {/* Quote text */}
                <p style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)', color: '#1e293b', lineHeight: 1.78, fontFamily: 'Inter, sans-serif', fontWeight: 400, marginBottom: '28px', fontStyle: 'italic' }}>
                  {t.quote}
                </p>
                {/* Divider */}
                <div style={{ width: '32px', height: '2px', background: 'linear-gradient(90deg, #0ea5e9, #0369a1)', borderRadius: '9999px', marginBottom: '16px' }} />
                {/* Author */}
                <div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: '0.95rem', color: '#0c1f32', marginBottom: '2px' }}>{t.name}</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: '#0369a1', fontWeight: 600, marginBottom: '2px' }}>{t.trip}</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>{t.country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER — near footer */}
      <section style={{ background: '#ffffff', padding: 'clamp(40px,6vw,72px) 24px' }}>
        <style>{`
          .cta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: center; max-width: 1152px; margin: 0 auto; }
          .cta-img { width:100%; display:block; border-radius:24px; object-fit:cover; object-position:center center; }
          @media(max-width:768px){
            .cta-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
            .cta-img { max-height: 240px; }
          }
        `}</style>
        <div className="cta-grid">
          <div>
            <p style={{ fontFamily:'Inter,sans-serif', fontSize:'0.78rem', fontWeight:700, color:'#0ea5e9', letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:'12px' }}>Start Your Journey</p>
            <h2 style={{ fontFamily:'Inter,sans-serif', fontSize:'clamp(2.2rem,3vw,3.2rem)', fontWeight:900, color:'#0c1f32', lineHeight:1.05, letterSpacing:'-0.02em', margin:'0 0 16px' }}>
              The World Is Waiting.<br />Are You Ready?
            </h2>
            <p style={{ fontFamily:'Inter,sans-serif', fontSize:'1rem', color:'#475569', lineHeight:1.75, maxWidth:'580px', margin:'0 0 32px' }}>
              Join thousands of explorers who have discovered premium destinations, cultural experiences, and life-changing journeys through Forever Young Tours.
            </p>
            <div style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
              <a href="/membership" style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'14px 28px', borderRadius:'9999px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', fontFamily:'Inter,sans-serif', fontWeight:800, fontSize:'0.95rem', textDecoration:'none', boxShadow:'0 8px 24px rgba(14,165,233,0.18)' }}>
                Become a Member <ArrowRight size={16} />
              </a>
              <a href="/tours/all" style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'14px 28px', borderRadius:'9999px', background:'#f8fafc', border:'1.5px solid #cbd5e1', color:'#0c1f32', fontFamily:'Inter,sans-serif', fontWeight:700, fontSize:'0.95rem', textDecoration:'none' }}>
                Explore Tours
              </a>
            </div>
          </div>
          <img
            src="/images/pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg"
            alt="Ready to explore"
            className="cta-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
    </div>
  )
}

const HFONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const detectBase64MimeHome = (b64) => {
  try {
    const head = atob(b64.slice(0, 16))
    if (head.startsWith('\x89PNG')) return 'image/png'
    if (head.startsWith('GIF8')) return 'image/gif'
    if (head.charCodeAt(0) === 0xFF && head.charCodeAt(1) === 0xD8) return 'image/jpeg'
  } catch { /* ignore */ }
  return 'image/jpeg'
}

const getImageSrcHome = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') return null
  const s = imageUrl.trim()
  if (s.startsWith('data:')) return s
  if (s.startsWith('http://') || s.startsWith('https://')) return s
  if (s.startsWith('/')) return s
  if (s.length > 100) {
    const clean = s.replace(/^data:[^,]+,/, '')
    const mime = detectBase64MimeHome(clean)
    return `data:${mime};base64,${clean}`
  }
  // plain filename — serve from /images/
  if (/\.(jpe?g|png|gif|webp|svg|avif)$/i.test(s)) return `/images/${s}`
  return null
}

const COUNTRY_IMG_HOME = {
  'Rwanda': '/images/Rwanda.jpg', 'Kenya': '/images/Kenya.jpg',
  'Tanzania': '/images/Tanzania.jpg', 'Ghana': '/images/Ghana.jpg',
  'South Africa': '/images/Southafrica.jpg', 'Morocco': '/images/Morroco.jpg',
  'Uganda': '/images/uganda.jpg', 'Nigeria': '/images/nollywood.jpg',
  'Egypt': '/images/egypt.jpg', 'United States': '/images/united states.jpg',
  'Canada': '/images/canada.jpg', 'Jamaica': '/images/jamaica.jpg',
  'UAE': '/images/UAE.jpg', 'Qatar': '/images/qatar.jpg',
  'Oman': '/images/oman.jpg', 'France': '/images/paris.jpg',
}
const CAT_IMG_HOME = {
  adventure_tours:  '/images/Adventure Tours.jpg',
  cultural_tours:   '/images/Cultural Exchanges.jpg',
  city_break_tours: '/images/city breaks.jpg',
  agro_tours:       '/images/agro tours.jpg',
  cruises_tours:    '/images/Cruises.jpg',
  rail_tours:       '/images/Rail Tours.jpg',
  conference_tours: '/images/Conferences & Expos.jpg',
  sports_tours:     '/images/Sports Tourism.jpg',
  motorcoach_tours: '/images/Motorcoach Tours.jpg',
}

const resolveTourImageHome = (tour) => {
  const src = getImageSrcHome(tour.imageUrl) || getImageSrcHome(tour.coverimagae) || getImageSrcHome(tour.coverImage)
  if (src) return src
  try {
    const imgs = JSON.parse(tour.tourImagesJson || '[]')
    if (Array.isArray(imgs) && imgs.length > 0) {
      const first = imgs[0]
      const resolved = getImageSrcHome(typeof first === 'string' ? first : first?.url || first?.src)
      if (resolved) return resolved
    }
  } catch { /* ignore */ }
  // fallback by country then category
  const country = tour.destinationCountry || tour.destination || ''
  for (const [key, img] of Object.entries(COUNTRY_IMG_HOME)) {
    if (country.toLowerCase().includes(key.toLowerCase())) return img
  }
  const cat = (tour.category || '').replace(/_tours$/, '') + '_tours'
  return CAT_IMG_HOME[cat] || CAT_IMG_HOME[tour.category] || '/images/shai-pal-2z41T7DXDkU-unsplash.jpg'
}

const TourCardHome = ({ tour }) => {
  const navigate = useNavigate()
  const imgSrc = resolveTourImageHome(tour)

  return (
    <div
      style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease', cursor: 'pointer' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}
      onClick={() => navigate(`/tour/${tour._id}`)}
    >
      {/* Image */}
      <div style={{ height: '185px', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)', position: 'relative', overflow: 'hidden' }}>
        {imgSrc && (
          <img src={imgSrc} alt={tour.name} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
        )}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.35) 0%,transparent 60%)' }} />
        {tour.category && (
          <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 10px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
            <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{tour.category.replace(/_/g, ' ')}</span>
          </div>
        )}
        {tour.featured && (
          <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(245,158,11,0.95)', padding: '3px 10px', borderRadius: '9999px' }}>
            <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700 }}>&#9733; Featured</span>
          </div>
        )}
      </div>
      {/* Body */}
      <div style={{ padding: '20px 22px 22px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', lineHeight: 1.35, fontFamily: HFONT }}>{tour.name}</h3>
        {tour.description && (
          <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.58, marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: HFONT }}>
            {tour.description}
          </p>
        )}
        <div style={{ display: 'flex', gap: '14px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {tour.durationDays && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: HFONT }}>
              <Clock size={12} style={{ color: '#0ea5e9' }} />{tour.durationDays} days
            </span>
          )}
          {tour.maxParticipants && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: HFONT }}>
              <Users size={12} style={{ color: '#0ea5e9' }} />Max {tour.maxParticipants}
            </span>
          )}
          {(tour.destinationCountry || tour.destination) && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: HFONT }}>
              <MapPin size={12} style={{ color: '#0ea5e9' }} />{tour.destinationCountry || tour.destination}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <button
            onClick={e => { e.stopPropagation(); navigate(`/tour/${tour._id}`) }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: HFONT }}
          >
            View <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
