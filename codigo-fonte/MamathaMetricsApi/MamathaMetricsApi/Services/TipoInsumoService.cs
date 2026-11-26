using Microsoft.Extensions.Options;
using MongoDB.Driver;
using MamathaMetricsApi.Models;

namespace MamathaMetricsApi.Services;

public class TipoInsumoService
{
    private readonly IMongoCollection<TipoInsumoDto> _tipoInsumoCollection;
    public TipoInsumoService(IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
    {
        var mongoClient = new MongoClient(mamathaMetricsDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mamathaMetricsDatabaseSettings.Value.DatabaseName);
        _tipoInsumoCollection = mongoDatabase.GetCollection<TipoInsumoDto>(mamathaMetricsDatabaseSettings.Value.TipoInsumoCollectionName);
    }
    public async Task<List<TipoInsumoDto>> GetAsync() =>
        await _tipoInsumoCollection.Find(_ => true).ToListAsync();
    public async Task<TipoInsumoDto?> GetAsync(string id) =>
        await _tipoInsumoCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateAsync(TipoInsumoDto newTipoInsumo) =>
        await _tipoInsumoCollection.InsertOneAsync(newTipoInsumo);
    public async Task UpdateAsync(string id, TipoInsumoDto updatedTipoInsumo) =>
        await _tipoInsumoCollection.ReplaceOneAsync(x => x.Id == id, updatedTipoInsumo);
    public async Task RemoveAsync(string id) =>
        await _tipoInsumoCollection.DeleteOneAsync(x => x.Id == id);

}
