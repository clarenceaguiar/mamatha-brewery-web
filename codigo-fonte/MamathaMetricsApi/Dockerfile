# --- Estágio 1: Build (Compilação) ---
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /app
COPY *.sln .
COPY MamathaMetricsApi/*.csproj ./MamathaMetricsApi/
RUN dotnet restore
COPY . .
WORKDIR /app/MamathaMetricsApi
RUN dotnet publish -c Release -o /app/publish

# --- Estágio 2: Final (Execução) ---
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "MamathaMetricsApi.dll"]