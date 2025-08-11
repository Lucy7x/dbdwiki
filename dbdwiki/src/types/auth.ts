// Define a estrutura de um comentário
export interface ProfileComment {
  commenterId: string;
  commenterDisplayName: string;
  text: string;
  createdAt: string;
}

// Define a estrutura de uma avaliação
export interface ProfileRating {
  raterId: string;
  score: number;
}

// Define a estrutura de uma build
export interface CharacterBuild {
  characterName: string;
  perks: string[];
}

// Este tipo corresponde ao seu UserProfileResponseDto.cs na API
// Agora que os tipos acima estão definidos, esta interface não dará mais erro.
export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  email: string;
  profilePictureBase64: string;
  role: string;
  bio: string;
  createdAt: string; 
  favoriteKillers: CharacterBuild[];
  favoriteSurvivors: CharacterBuild[];
  comments: ProfileComment[];
}

// Este tipo corresponde ao seu RegisterUserDto.cs na API
export interface RegisterUserDto {
  usuario: string;
  nomeDeUsuario: string;
  email: string;
  senha: string;
}

// Este tipo corresponde ao seu LoginDto.cs na API
export interface LoginDto {
  username: string;
  password: string;
}